import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { invoke } from "@tauri-apps/api/core";

export function Register() {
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
        try {
          const result = await invoke<string>("register_user", { username, password });
          login(result);
          navigate("/");
        } catch (e) {
          if ((e as Error).message?.includes("window.__TAURI_INTERNALS__")) {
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
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-secondary/20 blur-[120px]"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary/20 blur-[120px]"></div>
      </div>

      <div className="bg-surface-container/80 backdrop-blur-md p-8 rounded-lg border border-secondary/30 shadow-[0_0_30px_rgba(0,255,204,0.1)] max-w-md w-full z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black font-headline text-secondary glow-cyan tracking-tighter mb-2">HackSim_OS</h1>
          <p className="text-xs font-label text-slate-400 uppercase tracking-widest">Clearance Registration</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 border border-error/50 bg-error/10 text-error text-xs font-mono text-center rounded">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-label text-secondary/80 uppercase mb-2">Requested Operator ID</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="material-symbols-outlined text-secondary/50 text-sm">badge</span>
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-surface-container-highest border border-outline-variant rounded py-2 pl-10 pr-3 text-sm text-on-surface focus:outline-none focus:border-secondary/70 focus:ring-1 focus:ring-secondary/50 transition-all font-mono"
                placeholder="NEW_OP"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-label text-secondary/80 uppercase mb-2">Generate Access Code</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="material-symbols-outlined text-secondary/50 text-sm">enhanced_encryption</span>
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-container-highest border border-outline-variant rounded py-2 pl-10 pr-3 text-sm text-on-surface focus:outline-none focus:border-secondary/70 focus:ring-1 focus:ring-secondary/50 transition-all font-mono"
                placeholder="••••••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-secondary/20 border border-secondary text-secondary font-headline font-bold text-sm tracking-widest hover:bg-secondary/30 shadow-[0_0_16px_rgba(0,255,204,0.2)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer uppercase"
          >
            Request Access
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/login" className="text-[10px] font-label text-slate-500 hover:text-primary transition-colors uppercase">
            &lt; Back to Authentication
          </Link>
        </div>
      </div>
    </div>
  );
}
