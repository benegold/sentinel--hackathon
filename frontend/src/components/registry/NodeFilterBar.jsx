import React from 'react';

const NodeFilterBar = () => {
  return (
    <div className="bg-[#0A0F1E]/60 backdrop-blur-xl p-4 border border-cyan-500/20 shadow-[0_0_30px_rgba(0,255,255,0.05)] flex items-center justify-between">
      <div className="flex items-center gap-6 flex-1">
        
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400 text-sm">search</span>
          <input
            type="text"
            placeholder="SEARCH NODES..."
            className="w-full bg-[#050505] border-b border-cyan-400/20 py-2 pl-10 pr-4 text-xs font-mono text-cyan-100 placeholder:text-cyan-900 focus:outline-none focus:border-cyan-400 transition-all"
          />
        </div>

       
        <div className="flex items-center gap-2">
          <button className="px-4 py-1.5 text-[10px] font-headline font-bold uppercase tracking-widest text-cyan-400 bg-cyan-400/10 border border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)]">
            ALL
          </button>
          <button className="px-4 py-1.5 text-[10px] font-headline font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all">
            CRITICAL
          </button>
          <button className="px-4 py-1.5 text-[10px] font-headline font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all">
            WARNINGS
          </button>
          <button className="px-4 py-1.5 text-[10px] font-headline font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all">
            STABLE
          </button>
        </div>
      </div>

      
      <div className="flex items-center gap-3 border-l border-cyan-500/10 pl-6">
        <label className="text-[10px] font-mono text-slate-500 uppercase">Sort By:</label>
        <button className="flex items-center gap-2 text-[11px] font-mono text-cyan-400 hover:text-fuchsia-400 transition-colors">
          HEALTH STATUS
          <span className="material-symbols-outlined text-sm">expand_more</span>
        </button>
      </div>
    </div>
  );
};

export default NodeFilterBar;