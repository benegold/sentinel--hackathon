import React from 'react';

const TelemetryHeader = () => {
  return (
    <div className="mb-12 relative">
      <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-fuchsia-500 to-transparent opacity-50"></div>
      <h1 className="text-5xl font-headline font-bold italic tracking-[0.1em] gradient-text uppercase">TELEMETRY STREAM</h1>
      <p className="font-mono text-cyan-400 mt-2 tracking-[0.2em] text-sm opacity-80 uppercase">REAL‑TIME METRICS FROM ALL NODES</p>
      <div className="flex gap-6 mt-6">
        <div className="bg-cyan-400/5 px-4 py-2 border-l-2 border-fuchsia-500">
          <p className="text-[10px] text-slate-400 uppercase">Active Streams</p>
          <p className="text-sm font-mono text-fuchsia-500">1,402</p>
        </div>
        <div className="bg-cyan-400/5 px-4 py-2 border-l-2 border-emerald-500">
          <p className="text-[10px] text-slate-400 uppercase">Avg Throughput</p>
          <p className="text-sm font-mono text-emerald-500">1.8 GB/s</p>
        </div>
        <div className="bg-cyan-400/5 px-4 py-2 border-l-2 border-rose-500">
          <p className="text-[10px] text-slate-400 uppercase">Error Rate</p>
          <p className="text-sm font-mono text-rose-500">0.03%</p>
        </div>
      </div>
    </div>
  );
};

export default TelemetryHeader;