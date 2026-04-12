use tauri::{AppHandle, Emitter};
use tokio::io::AsyncReadExt;
use tokio::net::TcpListener;
use std::process::{Child, Command};
use serde_json::Value;
use std::sync::Mutex;
use once_cell::sync::Lazy;
use std::fs;

use serde::{Deserialize, Serialize};
use sha2::{Sha256, Digest};
use std::collections::HashMap;

#[derive(Serialize, Deserialize, Clone)]
struct ScenarioState {
    phase: u32,
    phase_name: String,
    logs: Vec<String>,
}

struct ScenarioManager {
    attacker_vm: Option<Child>,
    target_vm: Option<Child>,
    state: ScenarioState,
}

static SCENARIO_MANAGER: Lazy<Mutex<ScenarioManager>> = Lazy::new(|| {
    Mutex::new(ScenarioManager {
        attacker_vm: None,
        target_vm: None,
        state: ScenarioState {
            phase: 1,
            phase_name: "Initial Access".to_string(),
            logs: vec![],
        },
    })
});

fn get_auth_file() -> std::path::PathBuf {
    std::env::current_dir().unwrap().join("auth.json")
}

fn load_users() -> HashMap<String, String> {
    let auth_file = get_auth_file();
    if auth_file.exists() {
        if let Ok(data) = fs::read_to_string(&auth_file) {
            if let Ok(users) = serde_json::from_str(&data) {
                return users;
            }
        }
    }
    HashMap::new()
}

fn save_users(users: &HashMap<String, String>) -> Result<(), String> {
    let auth_file = get_auth_file();
    let data = serde_json::to_string(users).map_err(|e| e.to_string())?;
    fs::write(auth_file, data).map_err(|e| e.to_string())?;
    Ok(())
}

fn hash_password(password: &str) -> String {
    let mut hasher = Sha256::new();
    hasher.update(password.as_bytes());
    let result = hasher.finalize();
    hex::encode(result)
}

#[tauri::command]
fn register_user(username: String, password: String) -> Result<String, String> {
    if username.is_empty() || password.is_empty() {
        return Err("Username and password cannot be empty".into());
    }

    let mut users = load_users();
    if users.contains_key(&username) {
        return Err("User already exists".into());
    }

    let hashed_password = hash_password(&password);
    users.insert(username.clone(), hashed_password);

    save_users(&users)?;
    Ok(username)
}

#[tauri::command]
fn login_user(username: String, password: String) -> Result<String, String> {
    let users = load_users();
    let hashed_password = hash_password(&password);

    if let Some(stored_hash) = users.get(&username) {
        if stored_hash == &hashed_password {
            return Ok(username);
        }
    }

    Err("Invalid credentials".into())
}

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn start_scenario() -> Result<String, String> {
    let mut manager = SCENARIO_MANAGER.lock().unwrap();

    // Clean up any existing instances first
    if manager.attacker_vm.is_some() || manager.target_vm.is_some() {
        return Err("A scenario is already running. Please stop it first.".into());
    }

    let vms_dir = std::env::current_dir().map_err(|e| e.to_string())?.join("vms");
    fs::create_dir_all(&vms_dir).map_err(|e| format!("Failed to create vms directory: {}", e))?;

    let attacker_base = vms_dir.join("attacker-base.qcow2");
    let target_base = vms_dir.join("target-base.qcow2");
    let attacker_diff = vms_dir.join("attacker-diff.qcow2");
    let target_diff = vms_dir.join("target-diff.qcow2");

    // Ensure base images exist (create empty ones if they don't, just so qemu-img doesn't crash in this sim)
    if !attacker_base.exists() {
        Command::new("qemu-img")
            .args(["create", "-f", "qcow2", attacker_base.to_str().unwrap(), "10G"])
            .output()
            .map_err(|e| format!("Failed to create mock attacker base disk: {}", e))?;
    }
    if !target_base.exists() {
        Command::new("qemu-img")
            .args(["create", "-f", "qcow2", target_base.to_str().unwrap(), "10G"])
            .output()
            .map_err(|e| format!("Failed to create mock target base disk: {}", e))?;
    }

    // Create differential disks using qemu-img
    let attacker_img_res = Command::new("qemu-img")
        .args(["create", "-f", "qcow2", "-b", attacker_base.to_str().unwrap(), "-F", "qcow2", attacker_diff.to_str().unwrap()])
        .output()
        .map_err(|e| format!("Failed to execute qemu-img for attacker diff: {}", e))?;

    if !attacker_img_res.status.success() {
        return Err(format!("qemu-img failed for attacker diff: {:?}", String::from_utf8_lossy(&attacker_img_res.stderr)));
    }

    let target_img_res = Command::new("qemu-img")
        .args(["create", "-f", "qcow2", "-b", target_base.to_str().unwrap(), "-F", "qcow2", target_diff.to_str().unwrap()])
        .output()
        .map_err(|e| format!("Failed to execute qemu-img for target diff: {}", e))?;

    if !target_img_res.status.success() {
        return Err(format!("qemu-img failed for target diff: {:?}", String::from_utf8_lossy(&target_img_res.stderr)));
    }

    // Spawn Attacker VM
    // We conditionally use whpx only if on windows. For cross-platform simulation, kvm on linux.
    let accel = if cfg!(target_os = "windows") { "whpx" } else { "kvm" };

    let attacker_child = Command::new("qemu-system-x86_64")
        .args(["-accel", accel])
        .args(["-m", "2048"])
        .args(["-drive", &format!("file={},format=qcow2", attacker_diff.to_str().unwrap())])
        .args(["-netdev", "socket,id=net0,mcast=230.0.0.1:1234"])
        .args(["-device", "virtio-net-pci,netdev=net0"])
        .args(["-vnc", ":0"]) // VNC on 5900
        .spawn()
        .map_err(|e| format!("Failed to spawn attacker VM: {}", e))?;

    // Spawn Target VM
    let target_child = Command::new("qemu-system-x86_64")
        .args(["-accel", accel])
        .args(["-m", "2048"])
        .args(["-drive", &format!("file={},format=qcow2", target_diff.to_str().unwrap())])
        .args(["-netdev", "socket,id=net1,mcast=230.0.0.1:1234"])
        .args(["-device", "virtio-net-pci,netdev=net1"])
        .args(["-vnc", ":1"]) // VNC on 5901
        // Add virtio-serial for telemetry mapped to localhost:4444
        .args(["-device", "virtio-serial"])
        .args(["-chardev", "socket,host=127.0.0.1,port=4444,server=on,wait=off,id=ch1"])
        .args(["-device", "virtserialport,chardev=ch1,name=telemetry.port"])
        .spawn()
        .map_err(|e| format!("Failed to spawn target VM: {}", e))?;

    manager.attacker_vm = Some(attacker_child);
    manager.target_vm = Some(target_child);

    Ok("Scenario started successfully".into())
}

#[tauri::command]
fn stop_scenario() -> Result<String, String> {
    let mut manager = SCENARIO_MANAGER.lock().unwrap();

    if let Some(mut child) = manager.attacker_vm.take() {
        let _ = child.kill();
        let _ = child.wait();
    }

    if let Some(mut child) = manager.target_vm.take() {
        let _ = child.kill();
        let _ = child.wait();
    }

    // Clean up the diff disks
    let vms_dir = std::env::current_dir().unwrap().join("vms");
    let _ = fs::remove_file(vms_dir.join("attacker-diff.qcow2"));
    let _ = fs::remove_file(vms_dir.join("target-diff.qcow2"));

    Ok("Scenario stopped successfully".into())
}

async fn start_telemetry_listener(app_handle: AppHandle) {
    // Listen on localhost:4444 for telemetry events from the guest VMs via virtio-serial TCP map
    let listener = match TcpListener::bind("127.0.0.1:4444").await {
        Ok(l) => l,
        Err(e) => {
            eprintln!("Failed to bind telemetry listener: {}", e);
            return;
        }
    };

    println!("Telemetry listener started on 127.0.0.1:4444");

    loop {
        match listener.accept().await {
            Ok((mut socket, _addr)) => {
                let app_handle = app_handle.clone();
                tokio::spawn(async move {
                    let mut buf = [0; 1024];
                    loop {
                        match socket.read(&mut buf).await {
                            Ok(0) => break, // Connection closed
                            Ok(n) => {
                                if let Ok(msg) = std::str::from_utf8(&buf[..n]) {
                                    let state_clone = {
                                        let mut manager = SCENARIO_MANAGER.lock().unwrap();

                                        // Update logs
                                        manager.state.logs.push(msg.trim().to_string());

                                        // Very simple state machine based on expected events
                                        if let Ok(json) = serde_json::from_str::<Value>(msg) {
                                            if let Some(event_type) = json.get("event").and_then(|v| v.as_str()) {
                                                if event_type == "root_login_success" && manager.state.phase == 1 {
                                                    manager.state.phase = 2;
                                                    manager.state.phase_name = "Privilege Escalation & Persistence".to_string();
                                                }
                                            }
                                        }

                                        manager.state.clone()
                                    };

                                    let _ = app_handle.emit("scenario_state_update", state_clone);
                                }
                            }
                            Err(_) => break,
                        }
                    }
                });
            }
            Err(e) => eprintln!("Failed to accept connection: {}", e),
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, start_scenario, stop_scenario, register_user, login_user])
        .setup(|app| {
            let handle = app.handle().clone();
            // Start the background telemetry listener
            tokio::spawn(start_telemetry_listener(handle));
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
