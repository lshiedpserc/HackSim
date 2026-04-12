import { useState, useEffect } from "react";
import { listen } from "@tauri-apps/api/event";
import { VncViewer } from "../components/VncViewer";

interface ScenarioState {
  phase: number;
  phase_name: string;
  logs: string[];
}

export function Workspace() {
  const [state, setState] = useState<ScenarioState>({
    phase: 1,
    phase_name: "Initial Access",
    logs: [],
  });

  useEffect(() => {
    const unlisten = listen<ScenarioState>("scenario_state_update", (event) => {
      setState(event.payload);
    });

    return () => {
      unlisten.then(f => f());
    };
  }, []);

  return (
    <div className="h-full flex flex-col p-4 gap-4 overflow-hidden relative z-10 w-full">
      {/* Top Half: GUI VMs */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-4 min-h-0">

        {/* Attacker GUI VM */}
        <div className="bg-surface-container relative flex flex-col neon-border-primary rounded-lg overflow-hidden group">
          <div className="absolute inset-0 bg-[#1a0010]/40 z-0"></div>

          <div className="h-8 bg-[#1a0010] flex items-center justify-between px-3 border-b border-primary/30 z-10">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-sm">desktop_windows</span>
              <span className="font-label text-[10px] text-primary tracking-widest font-bold uppercase">ATTACKER_DESKTOP [KALI-GUI]</span>
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-primary/30"></div>
              <div className="w-2 h-2 rounded-full bg-primary/30"></div>
              <div className="w-2 h-2 rounded-full bg-primary"></div>
            </div>
          </div>

          <div className="flex-1 relative z-0">
            {/* VncViewer component replaces the mock image/desktop */}
            <VncViewer url="ws://localhost:5900" />

            {/* Optional Overlay for aesthetics (can be removed when real VNC is active) */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-50 mix-blend-screen">
              <span className="text-primary font-mono text-sm opacity-50">VNC_CONNECTION_WAITING...</span>
            </div>
          </div>
        </div>

        {/* Defender GUI VM */}
        <div className="bg-surface-container relative flex flex-col neon-border-secondary rounded-lg overflow-hidden group">
          <div className="absolute inset-0 bg-secondary-container/5 z-0"></div>

          <div className="h-8 bg-secondary-container/20 flex items-center justify-between px-3 border-b border-secondary/30 z-10">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-sm">desktop_windows</span>
              <span className="font-label text-[10px] text-secondary tracking-widest font-bold uppercase">DEFENDER_DESKTOP [UBUNTU-GUI]</span>
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-secondary/30"></div>
              <div className="w-2 h-2 rounded-full bg-secondary/30"></div>
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
            </div>
          </div>

          <div className="flex-1 relative z-0">
             <VncViewer url="ws://localhost:5901" />

             <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-50 mix-blend-screen">
              <span className="text-secondary font-mono text-sm opacity-50">VNC_CONNECTION_WAITING...</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Guide Panels */}
      <div className="flex-[0.8] grid grid-cols-1 xl:grid-cols-2 gap-4 min-h-0">

        {/* Attacker Guide Panel */}
        <div className="bg-surface-container/50 backdrop-blur-sm border border-outline-variant/30 rounded-lg p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined text-primary">psychology</span>
            </div>
            <div>
              <h2 className="font-headline font-bold text-lg text-on-surface">侵入ガイド: フェーズ0{state.phase}</h2>
              <p className="font-label text-xs text-slate-500 uppercase tracking-widest">{state.phase_name}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-3 bg-surface border-l-2 border-primary">
              <h3 className="font-headline font-bold text-xs text-primary mb-1 uppercase">現在の目標</h3>
              <p className="text-sm text-slate-300">
                {state.phase === 1
                  ? "ネットワークをスキャンし、稼働中のサービスを特定してください。ターゲットIP: 192.168.1.105"
                  : "HTTPサーバーの脆弱性を利用し、リバースシェルを確立してください。ターゲットIP: 192.168.1.105"
                }
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-surface p-3 rounded border border-outline-variant/20 group hover:border-primary/50 transition-colors cursor-pointer">
                <span className="text-[10px] text-slate-500 font-label uppercase">ツール A</span>
                <p className="text-xs font-bold text-on-surface mt-1">Exploit-DB 検索</p>
              </div>
              <div className="bg-surface p-3 rounded border border-outline-variant/20 group hover:border-primary/50 transition-colors cursor-pointer">
                <span className="text-[10px] text-slate-500 font-label uppercase">ツール B</span>
                <p className="text-xs font-bold text-on-surface mt-1">Payload 生成</p>
              </div>
            </div>

            <button className="w-full py-3 bg-primary text-on-primary font-headline font-extrabold text-sm uppercase tracking-tighter shadow-[0_0_16px_rgba(255,45,120,0.4)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer border-none">
              次のステップへ進む
            </button>
          </div>
        </div>

        {/* Defender Guide Panel */}
        <div className="bg-surface-container/50 backdrop-blur-sm border border-outline-variant/30 rounded-lg p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <span className="material-symbols-outlined text-secondary">security_update_good</span>
            </div>
            <div>
              <h2 className="font-headline font-bold text-lg text-on-surface">防衛プロトコル: 検知と遮断</h2>
              <p className="font-label text-xs text-slate-500 uppercase tracking-widest">Active Defense</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-3 bg-surface border-l-2 border-secondary">
              <h3 className="font-headline font-bold text-xs text-secondary mb-1 uppercase">脅威分析</h3>
              <p className="text-sm text-slate-300">不審なPOSTリクエストを検知しました。UFWを使用してソースIPを直ちにブロックしてください。</p>
            </div>

            <div className="space-y-2 max-h-32 overflow-y-auto custom-scrollbar">
              {state.logs.length === 0 ? (
                <div className="flex items-center justify-between p-3 bg-surface rounded border border-secondary/20">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-sm">visibility</span>
                    <span className="text-xs text-on-surface">IDS ログ監視中...</span>
                  </div>
                  <span className="text-[10px] font-mono text-secondary">REAL-TIME</span>
                </div>
              ) : (
                state.logs.map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-surface rounded border border-error/50">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-error text-sm">warning</span>
                      <span className="text-xs text-on-surface font-mono">{log}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <button className="w-full py-3 border border-secondary bg-transparent text-secondary font-headline font-extrabold text-sm uppercase tracking-tighter hover:bg-secondary/10 hover:shadow-[0_0_16px_rgba(0,255,204,0.3)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer">
              防御ログをエクスポート
            </button>
          </div>
        </div>
      </div>

      {/* Overlay Visuals */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[60] mix-blend-screen opacity-10">
        <div className="absolute top-4 right-4 p-8">
          <span className="text-[8px] font-mono text-secondary block text-right">SIM_ENGINE: GUI_MODE</span>
          <span className="text-[8px] font-mono text-secondary block text-right">LATENCY: 12ms</span>
        </div>
      </div>
    </div>
  );
}
