import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <div className="absolute inset-0 scanlines opacity-20 pointer-events-none"></div>
      <div className="p-8 max-w-7xl mx-auto relative z-10">

        {/* Hero / Title Section */}
        <div className="mb-12 relative">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/10 blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary/10 blur-[100px] pointer-events-none"></div>

          <h1 className="font-headline font-extrabold text-6xl md:text-8xl tracking-tighter text-white mb-2 italic">
            HackSim_<span className="text-primary glow-pink">TRAINING</span>_OS
          </h1>

          <div className="flex items-center gap-4">
            <div className="h-1 w-24 bg-secondary shadow-[0_0_10px_#00ffcc]"></div>
            <span className="font-label text-secondary uppercase tracking-[0.3em] font-bold text-sm">System Ready / Authorized Only</span>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Main Action Hub */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-surface-container p-1 border-glow-pink rounded-lg overflow-hidden group">
              <button
                onClick={() => navigate('/workspace')}
                className="w-full bg-surface-variant/50 p-8 flex flex-col items-center justify-center gap-4 hover:bg-primary/10 transition-all duration-300 border-none outline-none cursor-pointer"
              >
                <span className="material-symbols-outlined text-5xl text-primary glow-pink group-hover:scale-110 transition-transform">bolt</span>
                <span className="font-headline font-black text-xl text-on-surface uppercase tracking-widest">New Session</span>
                <span className="font-label text-[10px] text-primary/70">新規セッションを開始</span>
              </button>
            </div>

            <div className="bg-surface-container p-1 border-glow-cyan rounded-lg overflow-hidden group">
              <button className="w-full bg-surface-variant/50 p-6 flex items-center gap-6 hover:bg-secondary/10 transition-all duration-300 border-none outline-none cursor-pointer">
                <span className="material-symbols-outlined text-3xl text-secondary glow-cyan">database</span>
                <div className="text-left">
                  <span className="block font-headline font-bold text-md text-on-surface uppercase">Load Data</span>
                  <span className="font-label text-[10px] text-secondary/70">保存データを読み込む</span>
                </div>
              </button>
            </div>

            <div className="bg-surface-container p-1 border border-outline/30 rounded-lg overflow-hidden group">
              <button
                onClick={() => navigate('/settings')}
                className="w-full bg-surface-variant/30 p-6 flex items-center gap-6 hover:bg-white/5 transition-all duration-300 border-none outline-none cursor-pointer"
              >
                <span className="material-symbols-outlined text-3xl text-on-surface-variant">settings</span>
                <div className="text-left">
                  <span className="block font-headline font-bold text-md text-on-surface uppercase">Settings</span>
                  <span className="font-label text-[10px] text-on-surface-variant">システム設定</span>
                </div>
              </button>
            </div>
          </div>

          {/* Training Scenarios */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="bg-surface-container p-6 rounded-lg border border-outline-variant relative">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline font-bold text-xl flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary">history_edu</span>
                  近日のシナリオ
                </h2>
                <span className="font-label text-[10px] text-on-surface-variant px-2 py-1 border border-outline-variant">TOTAL: 04 ACTIVE</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Scenario Card 1 */}
                <div className="bg-surface-container-highest/50 p-4 border-l-2 border-primary hover:bg-surface-container-highest transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-label text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded">WEB_HACKING</span>
                    <span className="font-label text-[10px] text-on-surface-variant">LEVEL 02</span>
                  </div>
                  <h3 className="font-headline font-bold text-white mb-1 group-hover:text-primary transition-colors">SQL Injection Basics</h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Web脆弱性の基本を理解し、手動でのインジェクション手法を学びます。</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex-1 h-1 bg-surface-container-lowest overflow-hidden">
                      <div className="h-full bg-primary w-[65%]"></div>
                    </div>
                    <span className="font-label text-[10px] text-primary">65%</span>
                  </div>
                </div>

                {/* Scenario Card 2 */}
                <div className="bg-surface-container-highest/50 p-4 border-l-2 border-secondary hover:bg-surface-container-highest transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-label text-[10px] text-secondary bg-secondary/10 px-2 py-0.5 rounded">DEFENSE</span>
                    <span className="font-label text-[10px] text-on-surface-variant">LEVEL 05</span>
                  </div>
                  <h3 className="font-headline font-bold text-white mb-1 group-hover:text-secondary transition-colors">Firewall Hardening</h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2">次世代ファイアウォールの設定とパケットフィルタリングの最適化。</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex-1 h-1 bg-surface-container-lowest overflow-hidden">
                      <div className="h-full bg-secondary w-[20%] shadow-[0_0_5px_#00ffcc]"></div>
                    </div>
                    <span className="font-label text-[10px] text-secondary">20%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* System Status Card */}
            <div className="bg-surface p-6 rounded-lg border border-secondary/20 flex items-center gap-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield_with_heart</span>
              </div>
              <div className="w-24 h-24 relative flex-shrink-0">
                <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#1e1e30" strokeWidth="2"></path>
                  <path className="drop-shadow-[0_0_3px_#00ffcc]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#00ffcc" strokeDasharray="75, 100" strokeWidth="2"></path>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-headline font-bold text-lg text-secondary">75%</span>
                  <span className="font-label text-[8px] text-on-surface-variant">HEALTH</span>
                </div>
              </div>
              <div className="flex-1 z-10">
                <h4 className="font-headline font-bold text-sm mb-1 uppercase tracking-wider text-on-surface">システム整合性: 良好</h4>
                <p className="text-xs text-on-surface-variant mb-3 leading-relaxed">全てのトレーニングモジュールはオンラインです。最新の脆弱性データベース(CVE-2024)が同期されました。</p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
                    <span className="font-label text-[9px] uppercase">Proxy: Up</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
                    <span className="font-label text-[9px] uppercase">Node: 12.04</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* News / Logs Ticker */}
        <div className="mt-8 bg-surface-container-low border-y border-outline-variant py-2 overflow-hidden whitespace-nowrap">
          <div className="animate-marquee font-label text-[10px] text-secondary tracking-widest px-4 inline-block">
            [SYSTEM_LOG]: LOGIN SUCCESSFUL :: USER_ADMIN_NEO_TOKYO // [NEWS]: NEW CVE RELEASED FOR LINUX KERNEL 6.8 // [STATUS]: TRAINING_SIM_V3 IS NOW DEPLOYED // [SYSTEM_LOG]: LATENCY 14MS //
          </div>
        </div>
      </div>
    </>
  );
}
