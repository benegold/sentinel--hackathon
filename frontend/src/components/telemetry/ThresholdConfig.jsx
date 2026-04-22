import React from 'react';

const ThresholdConfig = () => {
  return (
    <div className="glass-panel p-6 border-l-4 border-l-orange-500">
      <h3 className="font-headline text-orange-500 text-sm font-bold tracking-[0.2em] uppercase mb-4">Threshold Configuration</h3>
      <div className="space-y-4">
        <div>
          <label className="font-mono text-[10px] text-cyan-400 uppercase block mb-1">Latency Warning (ms)</label>
          <input type="text" defaultValue="300" className="w-full bg-transparent border-b border-cyan-400/20 py-1 text-xs font-mono text-white focus:border-cyan-400 focus:outline-none" />
        </div>
        <div>
          <label className="font-mono text-[10px] text-cyan-400 uppercase block mb-1">Latency Critical (ms)</label>
          <input type="text" defaultValue="500" className="w-full bg-transparent border-b border-cyan-400/20 py-1 text-xs font-mono text-white focus:border-cyan-400 focus:outline-none" />
        </div>
        <div>
          <label className="font-mono text-[10px] text-cyan-400 uppercase block mb-1">Throughput Min (MB/s)</label>
          <input type="text" defaultValue="500" className="w-full bg-transparent border-b border-cyan-400/20 py-1 text-xs font-mono text-white focus:border-cyan-400 focus:outline-none" />
        </div>
        <button className="w-full py-2 border border-cyan-400/30 text-cyan-400 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-400/10 transition-all mt-2">
          APPLY THRESHOLDS
        </button>
      </div>
    </div>
  );
};

export default ThresholdConfig;