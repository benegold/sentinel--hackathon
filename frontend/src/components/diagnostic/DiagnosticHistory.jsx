import React from 'react';

const historyData = [
  { timestamp: '2024-05-20 14:22:11', node: 'ALPHA-CORE-01', probe: 'Freshness Latency', result: 'FAIL', duration: '2.3s' },
  { timestamp: '2024-05-20 14:15:03', node: 'sales_raw', probe: 'Schema Integrity', result: 'PASS', duration: '1.1s' },
  { timestamp: '2024-05-20 14:10:22', node: 'DELTA-PROC-77', probe: 'Connectivity', result: 'PASS', duration: '0.9s' },
  { timestamp: '2024-05-20 14:05:44', node: 'ALPHA-CORE-01', probe: 'Cardinality', result: 'WARN', duration: '1.8s' },
  { timestamp: '2024-05-20 13:58:12', node: 'SIGMA-GATE-09', probe: 'Encryption', result: 'PASS', duration: '0.7s' },
];

const getResultColor = (result) => {
  if (result === 'FAIL') return 'text-rose-500 border-rose-500/30 bg-rose-500/10';
  if (result === 'WARN') return 'text-orange-500 border-orange-500/30 bg-orange-500/10';
  return 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10';
};

const DiagnosticHistory = () => {
  return (
    <div className="glass-panel overflow-hidden">
      <div className="p-4 border-b border-cyan-500/20 bg-cyan-500/5">
        <h3 className="font-headline text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase">Diagnostic History Log</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-cyan-500/20">
              <th className="py-3 px-4 font-mono text-[10px] text-cyan-400 uppercase">Timestamp</th>
              <th className="py-3 px-4 font-mono text-[10px] text-cyan-400 uppercase">Node</th>
              <th className="py-3 px-4 font-mono text-[10px] text-cyan-400 uppercase">Probe</th>
              <th className="py-3 px-4 font-mono text-[10px] text-cyan-400 uppercase">Result</th>
              <th className="py-3 px-4 font-mono text-[10px] text-cyan-400 uppercase">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cyan-500/5">
            {historyData.map((row, idx) => (
              <tr key={idx} className="hover:bg-cyan-500/5 transition-all">
                <td className="py-3 px-4 font-mono text-[11px] text-slate-400">{row.timestamp}</td>
                <td className="py-3 px-4 font-mono text-xs text-white">{row.node}</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-300">{row.probe}</td>
                <td className="py-3 px-4">
                  <span className={`text-[9px] font-bold px-2 py-0.5 border uppercase ${getResultColor(row.result)}`}>
                    {row.result}
                  </span>
                </td>
                <td className="py-3 px-4 font-mono text-xs text-slate-500">{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticHistory;