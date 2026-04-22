import React from 'react';

const events = [
  { time: '14:22:11', node: 'ALPHA-CORE-01', severity: 'critical', message: 'Latency spike detected: 890ms' },
  { time: '14:18:45', node: 'sales_raw', severity: 'warning', message: 'Throughput dropped below threshold (1.2 GB/s)' },
  { time: '14:15:03', node: 'DELTA-PROC-77', severity: 'info', message: 'Heartbeat acknowledged' },
  { time: '14:10:22', node: 'SIGMA-GATE-09', severity: 'warning', message: 'Packet loss 2.4%' },
  { time: '14:05:44', node: 'ZETA-LINK-55', severity: 'info', message: 'Replication lag 0.2s' },
];

const TelemetryEventStream = () => {
  return (
    <div className="glass-panel overflow-hidden">
      <div className="p-4 border-b border-cyan-500/20 bg-cyan-500/5">
        <h3 className="font-headline text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase">Event Stream</h3>
      </div>
      <div className="divide-y divide-cyan-500/5 max-h-64 overflow-y-auto">
        {events.map((event, idx) => (
          <div key={idx} className="p-3 flex items-start gap-4 hover:bg-cyan-500/5 transition-all">
            <span className="font-mono text-[10px] text-slate-500 w-16">{event.time}</span>
            <span className="font-mono text-[11px] text-white w-32">{event.node}</span>
            <span className={`text-[9px] font-bold px-2 py-0.5 uppercase ${
              event.severity === 'critical' ? 'bg-rose-500/20 text-rose-500 border border-rose-500/40' :
              event.severity === 'warning' ? 'bg-orange-500/20 text-orange-500 border border-orange-500/40' :
              'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
            }`}>
              {event.severity}
            </span>
            <span className="text-[11px] text-slate-300 flex-1">{event.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TelemetryEventStream;