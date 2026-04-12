export function Settings() {
  return (
    <div className="p-8 max-w-5xl mx-auto scanlines">
      <div className="mb-10">
        <h1 className="text-4xl font-black font-headline tracking-tighter text-on-surface glow-pink mb-2 uppercase">System Settings</h1>
        <p className="text-on-surface-variant font-label text-sm">CONFIGURATION_MODULE_v4.2 // SECURITY_CLEARANCE: ALPHA</p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">

        {/* Account Section */}
        <section className="md:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container border-glow-pink p-6 rounded-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-lg bg-surface-container-highest flex items-center justify-center border border-primary/30 overflow-hidden bg-slate-800">
                {/* Avatar Placeholder */}
              </div>
              <div>
                <h2 className="font-headline font-bold text-primary tracking-tight">アカウント</h2>
                <p className="text-[10px] font-label text-slate-400">ID: 00-X-4921-SYS</p>
              </div>
            </div>
            <div className="space-y-4">
              <button className="w-full py-2 bg-surface-container-highest border border-primary/20 text-on-surface text-xs font-label hover:border-primary/60 transition-all cursor-pointer">
                プロフィールを編集
              </button>
              <button className="w-full py-2 bg-surface-container-highest border border-primary/20 text-on-surface text-xs font-label hover:border-primary/60 transition-all cursor-pointer">
                セキュリティ鍵の管理
              </button>
            </div>
          </div>

          <div className="bg-surface-container border-glow-cyan p-6 rounded-lg">
            <h2 className="font-headline font-bold text-secondary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">palette</span>
              UI テーマ
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center gap-2 p-3 rounded border border-secondary text-secondary bg-secondary/5 font-label text-[10px] cursor-pointer">
                <div className="w-full h-8 bg-gradient-to-r from-primary to-secondary opacity-50 rounded-sm"></div>
                NEON
              </button>
              <button className="flex flex-col items-center gap-2 p-3 rounded border border-outline text-slate-400 hover:border-white/30 transition-all font-label text-[10px] bg-transparent cursor-pointer">
                <div className="w-full h-8 bg-slate-800 rounded-sm"></div>
                STEALTH
              </button>
            </div>
          </div>
        </section>

        {/* Network & Resources Section */}
        <section className="md:col-span-8 space-y-6">

          {/* Network Config */}
          <div className="bg-surface-container border-glow-cyan p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline font-bold text-secondary text-xl tracking-tighter uppercase">ネットワーク構成</h2>
              <span className="text-[10px] font-label px-2 py-1 bg-secondary/10 text-secondary border border-secondary/30 rounded">ENCRYPTED_PATH</span>
            </div>

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-on-surface">プロキシ・チェーン・ルーティング</h3>
                  <p className="text-xs text-on-surface-variant">多層匿名化プロトコルを有効化します</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-5 bg-surface-container-highest border border-outline rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-secondary"></div>
                </label>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-label">
                  <span className="text-slate-400 uppercase">パケット暗号化強度</span>
                  <span className="text-secondary glow-cyan">AES-256 (ULTRA)</span>
                </div>
                <input type="range" min="0" max="100" defaultValue="85" className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary" />
                <div className="flex justify-between text-[10px] font-label text-slate-600">
                  <span>STANDARD</span>
                  <span>HIGH</span>
                  <span>PARANOID</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-surface-container-low border border-white/5 rounded">
                  <p className="text-[10px] font-label text-slate-500 mb-1">DNS セキュリティ</p>
                  <select className="w-full bg-transparent border-none text-xs font-label text-on-surface focus:ring-0 p-0 outline-none">
                    <option>Cloudflare (DoH)</option>
                    <option>Google DNS</option>
                    <option>Custom Node</option>
                  </select>
                </div>
                <div className="p-4 bg-surface-container-low border border-white/5 rounded">
                  <p className="text-[10px] font-label text-slate-500 mb-1">ポート隔離</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-label">有効</span>
                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#00ffcc]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* VM Resources */}
          <div className="bg-surface-container border-glow-pink p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline font-bold text-primary text-xl tracking-tighter uppercase">VM リソース割り当て</h2>
              <span className="text-[10px] font-label px-2 py-1 bg-primary/10 text-primary border border-primary/30 rounded">KERNAL_ALLOC</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-label">
                  <span className="text-slate-400 uppercase">CPU スレッド</span>
                  <span className="text-primary glow-pink">12 CORES</span>
                </div>
                <input type="range" min="1" max="32" defaultValue="12" className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-label">
                  <span className="text-slate-400 uppercase">メモリ制限 (RAM)</span>
                  <span className="text-primary glow-pink">24 GB</span>
                </div>
                <input type="range" min="4" max="64" defaultValue="24" className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary" />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-[10px] font-label text-slate-500 uppercase">バーストモード</p>
                <button className="mt-2 text-[10px] font-label px-4 py-1 border border-primary/50 text-primary rounded-full hover:bg-primary/10 transition-all bg-transparent cursor-pointer">OFF</button>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-label text-slate-500 uppercase">自動スケーリング</p>
                <button className="mt-2 text-[10px] font-label px-4 py-1 border border-secondary/50 text-secondary rounded-full bg-secondary/5 cursor-pointer">ON</button>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-label text-slate-500 uppercase">GPU パススルー</p>
                <button className="mt-2 text-[10px] font-label px-4 py-1 border border-slate-700 text-slate-500 rounded-full bg-transparent cursor-pointer">DISABLED</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Action */}
      <div className="mt-10 flex justify-end gap-4 relative z-10">
        <button className="px-8 py-3 bg-transparent border border-outline text-slate-400 font-label text-sm hover:text-white transition-colors cursor-pointer">設定をリセット</button>
        <button className="px-8 py-3 bg-primary text-on-primary font-headline font-bold text-sm shadow-[0_0_16px_rgba(255,45,120,0.4)] hover:scale-105 active:scale-95 transition-all border-none cursor-pointer">変更を保存</button>
      </div>
    </div>
  );
}
