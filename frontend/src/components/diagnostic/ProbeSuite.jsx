import React from 'react';

const probes = [
  { name: 'Connectivity', status: 'PASS', score: 100, description: 'All nodes reachable' },
  { name: 'Schema Integrity', status: 'PASS', score: 95, description: '3 warnings in staging tables' },
  { name: 'Freshness Latency', status: 'FAIL', score: 12, description: 'Pipeline stalled > 2h' },
  { name: 'Cardinality Match', status: 'WARN', score: 78, description: 'Row count mismatch' },
  { name: 'Encryption Check', status: 'PASS', score: 100, description: 'AES-256 active' },
];

const getStatusColor = (status) => {
  switch(status) {
    case 'PASS': return 'emerald-500';
    case 'FAIL': return 'rose-500';
    case 'WARN': return 'orange-500';
    default: return 'cyan-400';
  }
};

const ProbeSuite = () => {
  return (
    <div className="glass-panel p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="font-headline text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase">Active Probe Suite</h3>
        <span className="material-symbols-outlined text-cyan-400 text-sm">play_circle</span>
      </div>
      <div className="space-y-4">
        {probes.map((probe, idx) => {
          const color = getStatusColor(probe.status);
          return (
            <div key={idx} className="border-b border-cyan-500/10 pb-3 last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-headline text-xs font-bold text-white">{probe.name}</p>
                  <p className="text-[9px] font-mono text-slate-400">{probe.description}</p>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 border border-${color} text-${color} bg-${color}/5`}>
                  {probe.status}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1 bg-white/5">
                  <div className={`h-full bg-${color} w-[${probe.score}%]`} style={{ width: `${probe.score}%` }}></div>
                </div>
                <span className="font-mono text-[10px] text-slate-400">{probe.score}%</span>
                <button className="text-[8px] font-mono text-cyan-400 hover:text-cyan-300">RUN</button>
              </div>
            </div>
          );
        })}
      </div>
      <button className="w-full py-2 border border-cyan-400/30 text-cyan-400 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-400/10 transition-all">
        RUN ALL PROBES
      </button>
    </div>
  );
};

export default ProbeSuite;