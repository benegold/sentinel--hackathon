import React from 'react';

const FilterBar = () => {
  return (
    <div className="glass-panel p-4 mb-8 flex flex-wrap items-center gap-6 border-l-4 border-l-cyan-400">
      <div className="flex items-center space-x-3">
        <span className="material-symbols-outlined text-cyan-400 text-sm">calendar_today</span>
        <input
          type="text"
          defaultValue="2024.01.01 - 2024.05.20"
          className="bg-transparent border-b border-cyan-400/30 text-cyan-400 terminal-text text-sm focus:border-cyan-400 focus:ring-0 w-48 transition-all"
        />
      </div>

      <div className="flex items-center space-x-2">
        <button className="px-3 py-1 bg-cyan-400 text-[#050505] text-[10px] font-bold tracking-widest uppercase">
          ALL_EVENTS
        </button>
        <button className="px-3 py-1 border border-rose-500/40 text-rose-500 text-[10px] font-bold tracking-widest uppercase hover:bg-rose-500/10">
          CRITICAL
        </button>
        <button className="px-3 py-1 border border-[#FF8C00]/40 text-[#FF8C00] text-[10px] font-bold tracking-widest uppercase hover:bg-[#FF8C00]/10">
          WARNING
        </button>
      </div>

      <div className="flex-1 min-w-[200px] relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
          search
        </span>
        <input
          type="text"
          placeholder="QUERY ENTITY ID..."
          className="w-full bg-white/5 border border-cyan-500/20 py-2 pl-10 pr-4 text-cyan-400 terminal-text text-xs focus:outline-none focus:border-cyan-400 transition-all placeholder:text-slate-600"
        />
      </div>
    </div>
  );
};

export default FilterBar;