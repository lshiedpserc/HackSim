import { NavLink, Outlet } from "react-router-dom";

export function Layout() {
  return (
    <>
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#0a0a12]/80 backdrop-blur-md border-b border-[#ff2d78]/30 shadow-[inset_0_0_12px_rgba(255,45,120,0.1)]">
        <div className="flex items-center gap-4">
          <span className="text-xl font-black text-[#ff2d78] drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] font-headline tracking-tighter">
            HackSim
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-2 text-slate-400 font-label text-xs">
            <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
            <span className="material-symbols-outlined text-sm">wifi_tethering</span>
            <span className="material-symbols-outlined text-sm">battery_charging_full</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-primary/50 overflow-hidden bg-slate-800">
            {/* Placeholder for avatar */}
          </div>
        </div>
      </header>

      {/* Side Navigation */}
      <nav className="fixed left-0 top-0 h-full z-40 flex flex-col pt-20 pb-6 w-64 bg-[#0a0a12]/90 backdrop-blur-xl border-r border-[#00ffcc]/20 shadow-[0_0_20px_rgba(0,0,0,0.5)] hidden md:flex">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary/10 flex items-center justify-center border border-secondary/30 rounded">
              <span className="material-symbols-outlined text-secondary glow-cyan">security</span>
            </div>
            <div>
              <p className="font-headline font-bold text-xs text-[#ff2d78]">オペレーター</p>
              <p className="font-label text-[10px] text-secondary tracking-widest">SESSION_ACTIVE</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1 flex-grow">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 font-label text-sm uppercase transition-all duration-300 ${
                isActive
                  ? "bg-[#00ffcc]/10 text-[#00ffcc] border-l-4 border-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.5)]"
                  : "text-slate-500 hover:text-[#ff2d78] hover:bg-[#ff2d78]/5 hover:translate-x-1 border-l-4 border-transparent"
              }`
            }
          >
            <span className="material-symbols-outlined">terminal</span>
            ダッシュボード
          </NavLink>

          <NavLink
            to="/workspace"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 font-label text-sm uppercase transition-all duration-300 ${
                isActive
                  ? "bg-[#00ffcc]/10 text-[#00ffcc] border-l-4 border-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.5)]"
                  : "text-slate-500 hover:text-[#ff2d78] hover:bg-[#ff2d78]/5 hover:translate-x-1 border-l-4 border-transparent"
              }`
            }
          >
            <span className="material-symbols-outlined">memory</span>
            システムコア
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 font-label text-sm uppercase transition-all duration-300 ${
                isActive
                  ? "bg-[#00ffcc]/10 text-[#00ffcc] border-l-4 border-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.5)]"
                  : "text-slate-500 hover:text-[#ff2d78] hover:bg-[#ff2d78]/5 hover:translate-x-1 border-l-4 border-transparent"
              }`
            }
          >
            <span className="material-symbols-outlined">settings</span>
            設定
          </NavLink>
        </div>

        <div className="px-4 mt-auto flex flex-col gap-4">
          <button className="w-full py-2 border border-error/50 text-error font-headline font-bold text-xs hover:bg-error/10 transition-colors uppercase tracking-widest bg-transparent">
            緊急停止
          </button>

          <div className="flex justify-between px-2 pt-4 border-t border-white/5 text-slate-500 font-label text-[10px]">
             <div className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
               <span className="material-symbols-outlined text-sm">help</span>
               HELP
             </div>
             <div className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
               <span className="material-symbols-outlined text-sm">power_settings_new</span>
               LOGOUT
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="md:pl-64 pt-16 min-h-screen relative overflow-hidden bg-background">
         <Outlet />
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full h-16 bg-[#0a0a12]/90 backdrop-blur-md flex items-center justify-around border-t border-white/10 z-50 px-2">
         <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? "text-[#00ffcc] glow-cyan" : "text-slate-500"}`}>
            <span className="material-symbols-outlined">terminal</span>
            <span className="text-[8px] font-label uppercase">Dash</span>
         </NavLink>
         <NavLink to="/workspace" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? "text-[#00ffcc] glow-cyan" : "text-slate-500"}`}>
            <span className="material-symbols-outlined">memory</span>
            <span className="text-[8px] font-label uppercase">Core</span>
         </NavLink>
         <NavLink to="/settings" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? "text-[#00ffcc] glow-cyan" : "text-slate-500"}`}>
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[8px] font-label uppercase">Set</span>
         </NavLink>
      </nav>
    </>
  );
}
