import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { invoke } from "@tauri-apps/api/core";

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (username && password) {
      try {
        // Wrap in try catch for the actual backend, but support fallback for local dev if Tauri isn't injected
        try {
            const result = await invoke<string>("login_user", { username, password });
            login(result);
            navigate("/");
        } catch (e) {
            if ((e as TypeError)?.message?.includes("window.__TAURI_INTERNALS__ is not defined") ||
                (e as TypeError)?.message?.includes("invoke")) {
               login(username);
               navigate("/");
            } else {
               setErrorMsg(typeof e === "string" ? e : (e as Error).message);
            }
        }
      } catch (e) {
        setErrorMsg("An unexpected error occurred");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background scanlines relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 blur-[120px]"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-secondary/20 blur-[120px]"></div>
      </div>

      <div className="bg-surface-container/80 backdrop-blur-md p-8 rounded-lg border border-primary/30 shadow-[0_0_30px_rgba(255,45,120,0.15)] max-w-md w-full z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black font-headline text-primary glow-pink tracking-tighter mb-2">HackSim_OS</h1>
          <p className="text-xs font-label text-slate-400 uppercase tracking-widest">Operator Authentication</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 border border-error/50 bg-error/10 text-error text-xs font-mono text-center rounded">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-label text-primary/80 uppercase mb-2">Operator ID</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="material-symbols-outlined text-primary/50 text-sm">person</span>
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-surface-container-highest border border-outline-variant rounded py-2 pl-10 pr-3 text-sm text-on-surface focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/50 transition-all font-mono"
                placeholder="NEO_ADMIN"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-label text-primary/80 uppercase mb-2">Access Code</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="material-symbols-outlined text-primary/50 text-sm">lock</span>
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-container-highest border border-outline-variant rounded py-2 pl-10 pr-3 text-sm text-on-surface focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/50 transition-all font-mono"
                placeholder="••••••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-primary text-on-primary font-headline font-bold text-sm tracking-widest shadow-[0_0_16px_rgba(255,45,120,0.4)] hover:scale-[1.02] active:scale-95 transition-all border-none cursor-pointer uppercase"
          >
            Init Session
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/register" className="text-[10px] font-label text-slate-500 hover:text-secondary transition-colors uppercase">
            &gt; Request New Clearance
          </Link>
        </div>
      </div>
    </div>
  );
}
