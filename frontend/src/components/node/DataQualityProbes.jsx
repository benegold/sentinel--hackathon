import React from 'react';

const probes = [
  { name: 'Schema Integrity', probeId: '0x982', score: 90, status: 'Nominal', icon: 'verified', color: 'primary' },
  { name: 'Freshness Latency', probeId: '0x114', score: 12, status: 'Stale_Warning', icon: 'error', color: 'error' },
  { name: 'Cardinality Match', probeId: '0x442', score: 78, status: 'Within_Threshold', icon: 'query_stats', color: 'primary' },
];

const DataQualityProbes = () => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-headline text-primary-fixed-dim text-sm font-bold tracking-[0.2em] uppercase">Data Quality Probes</h3>
        <span className="material-symbols-outlined text-primary-fixed-dim text-sm">filter_alt</span>
      </div>

      {probes.map((probe, idx) => {
        const dashOffset = circumference - (probe.score / 100) * circumference;
        const textColor = probe.color === 'error' ? 'text-error' : 'text-primary-fixed-dim';
        const strokeColor = probe.color === 'error' ? '#FF3B5C' : '#00FFFF';
        const bgClass = probe.color === 'error' ? 'border-error/30 bg-error/5' : '';

        return (
          <div key={idx} className={`glass-panel glass-panel-top-left p-6 space-y-4 relative overflow-hidden group ${bgClass}`}>
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary-fixed-dim/10 to-transparent"></div>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-headline text-xs font-bold text-white uppercase tracking-wider">{probe.name}</p>
                <p className={`font-mono text-[10px] ${probe.color === 'error' ? 'text-error/70' : 'text-primary-fixed-dim/70'}`}>
                  PROBE_ID: {probe.probeId}
                </p>
              </div>
              <span className={`material-symbols-outlined ${textColor}`}>{probe.icon}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" fill="transparent" r={radius} stroke="#ffffff1a" strokeWidth="4" />
                  <circle
                    cx="32"
                    cy="32"
                    fill="transparent"
                    r={radius}
                    stroke={strokeColor}
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeWidth="4"
                  />
                </svg>
                <span className={`absolute inset-0 flex items-center justify-center font-mono text-xs ${textColor}`}>
                  {probe.score}%
                </span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="h-1 bg-white/5 w-full overflow-hidden">
                  <div className={`h-full ${probe.color === 'error' ? 'bg-error' : 'bg-primary-fixed-dim'} w-[${probe.score}%]`} style={{ width: `${probe.score}%` }}></div>
                </div>
                <p className={`text-[10px] font-mono uppercase ${probe.color === 'error' ? 'text-error' : 'text-on-surface/60'}`}>
                  Status: {probe.status}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DataQualityProbes;