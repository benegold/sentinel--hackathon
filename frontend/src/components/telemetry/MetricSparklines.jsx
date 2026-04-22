import React from 'react';

const nodesSpark = [
  { name: 'sales_raw', throughput: [45, 78, 92, 88, 76, 65], latency: [120, 145, 98, 110, 135, 142] },
  { name: 'ALPHA-CORE-01', throughput: [12, 8, 5, 3, 2, 1], latency: [450, 480, 520, 600, 750, 890] },
  { name: 'DELTA-PROC-77', throughput: [88, 90, 85, 92, 95, 98], latency: [45, 42, 48, 44, 41, 39] },
];

const MetricSparklines = () => {
  return (
    <div className="glass-panel p-6">
      <h3 className="font-headline text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase mb-4">Node Metric Sparklines</h3>
      <div className="space-y-6">
        {nodesSpark.map((node, idx) => {
          const maxThroughput = Math.max(...node.throughput);
          const maxLatency = Math.max(...node.latency);
          return (
            <div key={idx} className="border-b border-cyan-500/10 pb-4 last:border-0">
              <div className="flex justify-between mb-2">
                <span className="font-mono text-xs text-cyan-400">{node.name}</span>
                <span className="text-[9px] text-slate-500">Throughput (MB/s)</span>
              </div>
              <div className="flex items-end gap-[2px] h-8 mb-2">
                {node.throughput.map((val, i) => (
                  <div key={i} className="bg-cyan-400/60 w-full" style={{ height: `${(val / maxThroughput) * 100}%` }}></div>
                ))}
              </div>
              <div className="flex justify-between mb-1">
                <span className="text-[8px] text-slate-500">Latency (ms)</span>
                <span className="text-[8px] text-slate-500">↓</span>
              </div>
              <div className="flex items-end gap-[2px] h-6">
                {node.latency.map((val, i) => (
                  <div key={i} className="bg-fuchsia-500/60 w-full" style={{ height: `${(val / maxLatency) * 100}%` }}></div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MetricSparklines;