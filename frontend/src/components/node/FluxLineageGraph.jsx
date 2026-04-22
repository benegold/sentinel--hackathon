import React from 'react';

const FluxLineageGraph = () => {
  return (
    <div className="glass-panel h-[500px] relative overflow-hidden group">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="font-headline text-primary-fixed-dim text-sm font-bold tracking-[0.2em] uppercase">Flux Lineage Graph</h3>
        <p className="font-mono text-[10px] text-slate-500 uppercase mt-1">Real-time dependency mapping</p>
      </div>

      {/* SVG Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full">
        <path d="M 100,250 Q 200,250 250,250" fill="none" opacity="0.3" stroke="#00FFFF" strokeDasharray="5,5" strokeWidth="1.5" />
        <path d="M 350,250 Q 400,250 500,250" fill="none" opacity="0.3" stroke="#00FFFF" strokeDasharray="5,5" strokeWidth="1.5" />
        <path d="M 300,150 Q 300,200 300,200" fill="none" stroke="#FF00FF" strokeDasharray="4,4" strokeWidth="2" className="animate-pulse" />
      </svg>

      {/* Nodes */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full">
          {/* Upstream Node (Failing) */}
          <div className="absolute left-[5%] top-[40%] glass-panel border-2 border-secondary p-4 w-40 text-center shadow-[0_0_20px_rgba(255,0,255,0.2)]">
            <span className="material-symbols-outlined text-secondary mb-2">dangerous</span>
            <p className="font-mono text-[10px] text-white uppercase font-bold">crm_export_v2</p>
            <p className="text-[8px] text-secondary font-bold mt-1 uppercase">Connection_Loss</p>
          </div>
          {/* Current Node */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glass-panel border-2 border-tertiary-fixed p-6 w-56 text-center shadow-[0_0_30px_rgba(255,225,109,0.2)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-tertiary-fixed text-black text-[10px] font-bold px-3 py-0.5 uppercase tracking-tighter">Current_Node</div>
            <span className="material-symbols-outlined text-tertiary-fixed text-3xl mb-2">hub</span>
            <p className="font-mono text-xs text-white uppercase font-bold tracking-widest">sales_raw</p>
            <div className="flex justify-center gap-1 mt-2">
              <div className="w-1 h-1 bg-tertiary-fixed"></div>
              <div className="w-1 h-1 bg-tertiary-fixed"></div>
              <div className="w-1 h-1 bg-tertiary-fixed"></div>
            </div>
          </div>
          {/* Downstream Node */}
          <div className="absolute right-[5%] top-[40%] glass-panel border border-primary-fixed-dim/30 p-4 w-40 text-center">
            <span className="material-symbols-outlined text-primary-fixed-dim mb-2">analytics</span>
            <p className="font-mono text-[10px] text-white uppercase font-bold">finance_agg_h1</p>
            <p className="text-[8px] text-primary-fixed-dim font-bold mt-1 uppercase">Awaiting_Data</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-secondary rounded-full"></div>
          <span className="text-[10px] font-mono text-slate-500 uppercase">Input Failed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-tertiary-fixed rounded-full"></div>
          <span className="text-[10px] font-mono text-slate-500 uppercase">Selected</span>
        </div>
      </div>
    </div>
  );
};

export default FluxLineageGraph;