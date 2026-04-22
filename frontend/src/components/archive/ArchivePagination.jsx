import React from 'react';

const ArchivePagination = () => {
  return (
    <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="terminal-text text-[11px] text-slate-500 tracking-[0.1em] uppercase">
        SHOWING EVENTS 1–20 OF 147... <span className="text-cyan-400 ml-2">SCANNING REMAINDER...</span>
      </div>

      <div className="flex space-x-1">
        <button className="glass-panel px-3 py-2 text-cyan-400 hover:bg-cyan-400 hover:text-[#050505] transition-colors border-cyan-400/20">
          <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
        </button>
        <button className="px-4 py-2 bg-cyan-400 text-[#050505] terminal-text font-bold text-xs">01</button>
        <button className="glass-panel px-4 py-2 text-slate-400 terminal-text font-bold text-xs hover:text-cyan-400 transition-all border-cyan-400/20">02</button>
        <button className="glass-panel px-4 py-2 text-slate-400 terminal-text font-bold text-xs hover:text-cyan-400 transition-all border-cyan-400/20">03</button>
        <button className="glass-panel px-4 py-2 text-slate-400 terminal-text font-bold text-xs border-cyan-400/20">...</button>
        <button className="glass-panel px-4 py-2 text-slate-400 terminal-text font-bold text-xs hover:text-cyan-400 transition-all border-cyan-400/20">08</button>
        <button className="glass-panel px-3 py-2 text-cyan-400 hover:bg-cyan-400 hover:text-[#050505] transition-colors border-cyan-400/20">
          <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
        </button>
      </div>
    </div>
  );
};

export default ArchivePagination;