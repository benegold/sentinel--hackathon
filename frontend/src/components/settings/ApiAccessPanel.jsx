import React, { useState } from 'react';

const ApiAccessPanel = () => {
  const [showToken, setShowToken] = useState(false);
  const token = 'sk-sentinel-2024-ax88-k009-v2';

  return (
    <div className="glass-panel p-8">
      <div className="flex items-center gap-3 mb-6">
        <span className="material-symbols-outlined text-primary-fixed-dim">vpn_key</span>
        <h4 className="font-headline font-bold text-lg text-on-surface tracking-wider uppercase">
          API ACCESS TOKEN
        </h4>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <input
            type={showToken ? 'text' : 'password'}
            value={token}
            readOnly
            className="w-full bg-[#050505] border-b border-primary-fixed-dim/30 focus:border-primary-fixed-dim text-primary-fixed-dim font-mono text-sm px-4 py-3 outline-none transition-all"
          />
          <button
            onClick={() => setShowToken(!showToken)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary-fixed-dim transition-all"
          >
            <span className="material-symbols-outlined text-lg">
              {showToken ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        </div>
        <button className="bg-[#FF8C00]/10 border border-[#FF8C00] text-[#FF8C00] font-headline font-bold text-[10px] tracking-widest uppercase px-8 py-3 hover:bg-[#FF8C00] hover:text-black transition-all">
          REGENERATE
        </button>
      </div>

      <p className="font-mono text-[10px] text-outline mt-3 flex items-center gap-2">
        <span className="material-symbols-outlined text-xs">info</span>
        NEVER SHARE THIS TOKEN. LAST REGENERATED: 2024-05-12 14:02:11 UTC
      </p>
    </div>
  );
};

export default ApiAccessPanel;