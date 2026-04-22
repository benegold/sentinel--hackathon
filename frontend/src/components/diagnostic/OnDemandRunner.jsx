import React, { useState } from 'react';

const OnDemandRunner = () => {
  const [selectedNode, setSelectedNode] = useState('');
  const [selectedProbe, setSelectedProbe] = useState('');

  return (
    <div className="glass-panel p-6 border-l-4 border-l-orange-500">
      <h3 className="font-headline text-orange-500 text-sm font-bold tracking-[0.2em] uppercase mb-4">On‑Demand Diagnostic Runner</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <label className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest">Target Node</label>
          <select
            value={selectedNode}
            onChange={(e) => setSelectedNode(e.target.value)}
            className="w-full bg-transparent border-b border-cyan-400/20 py-2 text-cyan-100 text-xs font-mono focus:border-cyan-400 focus:outline-none"
          >
            <option value="">Select Node</option>
            <option value="ALPHA-CORE-01">ALPHA-CORE-01 (Critical)</option>
            <option value="sales_raw">sales_raw (Stalled)</option>
            <option value="DELTA-PROC-77">DELTA-PROC-77 (Stable)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest">Probe Type</label>
          <select
            value={selectedProbe}
            onChange={(e) => setSelectedProbe(e.target.value)}
            className="w-full bg-transparent border-b border-cyan-400/20 py-2 text-cyan-100 text-xs font-mono focus:border-cyan-400 focus:outline-none"
          >
            <option value="">Select Probe</option>
            <option value="Connectivity">Connectivity Test</option>
            <option value="Freshness">Freshness Latency</option>
            <option value="Schema">Schema Validation</option>
            <option value="Cardinality">Cardinality Match</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end">
        <button className="cta-gradient px-6 py-2 text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          RUN DIAGNOSTIC <span className="material-symbols-outlined text-sm">play_arrow</span>
        </button>
      </div>
    </div>
  );
};

export default OnDemandRunner;