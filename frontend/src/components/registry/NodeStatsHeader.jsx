import React from 'react';

const NodeStatsHeader = () => {
  return (
    <div className="flex gap-4 mb-1">
      <div className="bg-surface-container-high px-4 py-2 border-l-2 border-fuchsia-500">
        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Total Assets</p>
        <p className="text-xl font-mono text-fuchsia-500 font-bold">1,402</p>
      </div>
      <div className="bg-surface-container-high px-4 py-2 border-l-2 border-rose-500">
        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Anomalies</p>
        <p className="text-xl font-mono text-rose-500 font-bold">03</p>
      </div>
    </div>
  );
};

export default NodeStatsHeader;