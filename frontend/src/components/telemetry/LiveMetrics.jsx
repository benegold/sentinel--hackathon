import React, { useEffect, useState } from 'react';

// Simulated real‑time data
const generateData = () => ({
  throughput: Math.floor(Math.random() * 500) + 1500, // MB/s
  latency: Math.floor(Math.random() * 100) + 50,      // ms
  errors: Math.random() * 2,
});

const LiveMetrics = () => {
  const [metrics, setMetrics] = useState({ throughput: 1820, latency: 72, errors: 0.03 });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(generateData());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-headline text-fuchsia-500 text-sm font-bold tracking-[0.2em] uppercase">Live Metric Dashboard</h3>
        <span className="text-[10px] font-mono text-emerald-500 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> LIVE
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-cyan-500/5 p-4 border-l-2 border-cyan-400">
          <p className="text-[10px] text-slate-400 uppercase">Throughput (MB/s)</p>
          <p className="text-3xl font-mono text-cyan-400 font-bold">{metrics.throughput}</p>
          <div className="w-full h-1 bg-white/5 mt-2">
            <div className="h-full bg-cyan-400 w-[65%]"></div>
          </div>
        </div>
        <div className="bg-cyan-500/5 p-4 border-l-2 border-fuchsia-500">
          <p className="text-[10px] text-slate-400 uppercase">Avg Latency (ms)</p>
          <p className="text-3xl font-mono text-fuchsia-500 font-bold">{metrics.latency}</p>
          <div className="w-full h-1 bg-white/5 mt-2">
            <div className="h-full bg-fuchsia-500 w-[28%]"></div>
          </div>
        </div>
        <div className="bg-cyan-500/5 p-4 border-l-2 border-rose-500">
          <p className="text-[10px] text-slate-400 uppercase">Error Rate (%)</p>
          <p className="text-3xl font-mono text-rose-500 font-bold">{metrics.errors.toFixed(2)}</p>
          <div className="w-full h-1 bg-white/5 mt-2">
            <div className="h-full bg-rose-500 w-[3%]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMetrics;