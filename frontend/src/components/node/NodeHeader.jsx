import React from 'react';

const NodeHeader = ({ nodeName, tags, custodian, lastModified }) => {
  return (
    <section className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="flex items-center gap-1 text-error font-bold text-xs uppercase tracking-tighter animate-pulse">
            <span className="w-2 h-2 bg-error rounded-full"></span> CRITICAL
          </span>
          <span className="text-primary-fixed-dim font-mono text-[10px] uppercase">Node Deep Scan v.4.0</span>
        </div>
        <h2 className="text-5xl font-headline font-bold italic tracking-tight bg-gradient-to-r from-primary-fixed-dim via-white to-secondary bg-clip-text text-transparent drop-shadow-sm">
          NODE: {nodeName}
        </h2>
        <div className="flex gap-2 mt-4">
          {tags.map((tag, idx) => (
            <span key={idx} className="glass-panel px-3 py-1 text-[10px] font-bold text-primary-fixed-dim tracking-widest border border-primary-fixed-dim/30">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="text-right">
        <p className="font-mono text-xs text-primary-fixed-dim mb-1 uppercase tracking-widest opacity-60">Node Custodian</p>
        <p className="font-mono text-lg text-primary-fixed-dim font-bold tracking-tighter">{custodian}</p>
        <p className="font-mono text-[10px] text-slate-500 uppercase">Last modified: {lastModified}</p>
      </div>
    </section>
  );
};

export default NodeHeader;