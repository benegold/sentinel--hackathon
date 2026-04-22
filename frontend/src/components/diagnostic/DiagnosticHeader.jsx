import React from 'react';

const DiagnosticHeader = () => {
  return (
    <div className="mb-12 relative">
      <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-transparent opacity-50"></div>
      <h1 className="text-5xl font-headline font-bold italic tracking-[0.1em] gradient-text uppercase">DIAGNOSTIC SUITE</h1>
      <p className="font-mono text-cyan-400 mt-2 tracking-[0.2em] text-sm opacity-80 uppercase">SYSTEM HEALTH VALIDATION PROTOCOLS</p>
      <div className="flex gap-6 mt-6">
        <div className="bg-cyan-400/5 px-4 py-2 border-l-2 border-cyan-400">
          <p className="text-[10px] text-slate-400 uppercase">Last Full Scan</p>
          <p className="text-sm font-mono text-cyan-400">2024-05-20 14:22:11 UTC</p>
        </div>
        <div className="bg-cyan-400/5 px-4 py-2 border-l-2 border-emerald-500">
          <p className="text-[10px] text-slate-400 uppercase">Overall Health</p>
          <p className="text-sm font-mono text-emerald-500">98.4%</p>
        </div>
        <div className="bg-cyan-400/5 px-4 py-2 border-l-2 border-rose-500">
          <p className="text-[10px] text-slate-400 uppercase">Failing Probes</p>
          <p className="text-sm font-mono text-rose-500">02</p>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticHeader;