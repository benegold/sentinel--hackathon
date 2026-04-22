import React, { useState } from 'react';

const NodeSelector = () => {
  const [selectedNode, setSelectedNode] = useState('all');

  return (
    <div className="glass-panel p-6">
      <h3 className="font-headline text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase mb-4">Node Filter</h3>
      <select
        value={selectedNode}
        onChange={(e) => setSelectedNode(e.target.value)}
        className="w-full bg-transparent border-b border-cyan-400/20 py-2 text-cyan-100 text-xs font-mono focus:border-cyan-400 focus:outline-none mb-4"
      >
        <option value="all">All Nodes (1,402)</option>
        <option value="critical">Critical Only</option>
        <option value="sales_raw">sales_raw (Stalled)</option>
        <option value="ALPHA-CORE-01">ALPHA-CORE-01 (Critical)</option>
        <option value="DELTA-PROC-77">DELTA-PROC-77 (Stable)</option>
      </select>
      <div className="space-y-2 mt-4">
        <div className="flex justify-between text-[10px] font-mono">
          <span className="text-slate-400">Active Sessions</span>
          <span className="text-cyan-400">847</span>
        </div>
        <div className="flex justify-between text-[10px] font-mono">
          <span className="text-slate-400">Data Points/sec</span>
          <span className="text-cyan-400">12.4K</span>
        </div>
      </div>
    </div>
  );
};

export default NodeSelector;