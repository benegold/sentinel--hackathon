import React from 'react';

const NodeProfile = () => {
  return (
    <div className="glass-panel p-6 space-y-8">
      <h3 className="font-headline text-primary-fixed-dim text-sm font-bold tracking-[0.2em] uppercase">Node Profile</h3>

      {/* Row Count */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <span className="font-mono text-[10px] text-primary-fixed-dim uppercase tracking-wider">Row Count Capacity</span>
          <span className="font-mono text-xs text-white">4.2M / 10M</span>
        </div>
        <div className="h-2 bg-white/5 w-full relative">
          <div className="absolute left-0 top-0 h-full bg-primary-fixed-dim shadow-[0_0_10px_#00FFFF]" style={{ width: '42%' }}></div>
        </div>
      </div>

      
      <div className="space-y-3">
        <span className="font-mono text-[10px] text-primary-fixed-dim uppercase tracking-wider block">Freshness Deadline</span>
        <div className="flex items-center gap-4">
          <div className="text-3xl font-mono text-white font-bold tracking-tighter">02:22:45</div>
          <span className="material-symbols-outlined text-error animate-pulse">timer</span>
        </div>
      </div>

      
      <div className="space-y-6 pt-4 border-t border-white/5">
        <div className="space-y-2">
          <span className="font-mono text-[10px] text-primary-fixed-dim uppercase tracking-wider block">Write Throughput (24h)</span>
          <div className="h-12 w-full flex items-end gap-[2px]">
            {[20, 45, 30, 80, 60, 40, 90, 20].map((height, i) => (
              <div key={i} className={`bg-primary-fixed-dim/40 w-full h-[${height}%] ${i === 4 ? 'bg-primary-fixed-dim shadow-[0_0_8px_#00FFFF]' : ''}`} style={{ height: `${height}%` }}></div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <span className="font-mono text-[10px] text-primary-fixed-dim uppercase tracking-wider block">Query Latency (Avg)</span>
          <div className="h-12 w-full flex items-end gap-[2px]">
            {[90, 80, 95, 100, 85, 70, 60, 40].map((height, i) => (
              <div key={i} className={`bg-secondary/40 w-full h-[${height}%] ${i === 3 ? 'bg-secondary shadow-[0_0_8px_#FF00FF]' : ''}`} style={{ height: `${height}%` }}></div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="space-y-3 pt-4 border-t border-white/5">
        {[
          { label: 'Cluster', value: 'US-EAST-01' },
          { label: 'Provider', value: 'SNOWFLAKE' },
          { label: 'Encrypted', value: 'TRUE', highlight: true },
          { label: 'Replication', value: '3-WAY' },
        ].map((prop, idx) => (
          <div key={idx} className="flex justify-between py-1">
            <span className="font-mono text-[10px] text-slate-500 uppercase">{prop.label}</span>
            <span className={`font-mono text-[10px] ${prop.highlight ? 'text-success font-bold' : 'text-white'}`}>{prop.value}</span>
          </div>
        ))}
      </div>

      
      <div className="bg-white/5 border border-white/10 p-4 mt-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary-fixed-dim text-sm">info</span>
          <span className="font-mono text-[10px] text-primary-fixed-dim uppercase font-bold tracking-widest">System Note</span>
        </div>
        <p className="text-[10px] font-mono text-slate-400 italic">
          Node "sales_raw" is currently locked for modification by SYSTEM_USER. Auto-remediation is queued for 04:00 UTC.
        </p>
      </div>
    </div>
  );
};

export default NodeProfile;