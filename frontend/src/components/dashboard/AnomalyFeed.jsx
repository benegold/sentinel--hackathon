import React from 'react'

const AnomalyFeed = () => {
  const anomalies = [
    {
      type: 'CRITICAL_EXCEPTION',
      time: '14:02:11',
      description: 'Unauthorized payload injection attempt detected in Node_04 (EU-West).',
      tags: ['IP: 192.168.1.X', 'ID: SEC_88'],
      severity: 'critical',
    },
    {
      type: 'STALE_PIPELINE',
      time: '13:45:00',
      description: 'Sync interval exceeded 500ms threshold for Snowflake_Production cluster.',
      tags: [],
      severity: 'warning',
    },
    {
      type: 'PACKET_LOSS',
      time: '12:12:04',
      description: 'Gateway timeout on edge node 0xff-a. Auto-rerouting established.',
      tags: [],
      severity: 'degraded',
    },
    {
      type: 'SYSTEM_CHECK',
      time: '11:00:00',
      description: 'Global sweep completed. 99% of nodes reporting healthy state.',
      tags: [],
      severity: 'info',
    },
  ]

  const severityColors = {
    critical: { border: 'rose-500', text: 'rose-500', bg: 'rose-500' },
    warning: { border: 'orange-500', text: 'orange-500', bg: 'orange-500' },
    degraded: { border: 'rose-500/40', text: 'rose-500/60', bg: 'rose-500/40' },
    info: { border: 'cyan-500/40', text: 'cyan-400/60', bg: 'cyan-500/40' },
  }

  return (
    <>
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-headline font-bold text-rose-500 tracking-widest text-sm uppercase">
          ANOMALY_FEED
        </h2>
        <div className="h-[1px] flex-1 bg-rose-500/20"></div>
      </div>

      <div className="relative pl-6 space-y-6">
        {/* Vertical Timeline Wire */}
        <div className="absolute left-[3px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-rose-500 via-orange-500 to-transparent"></div>

        {anomalies.map((anomaly, idx) => {
          const colors = severityColors[anomaly.severity]
          return (
            <div
              key={idx}
              className={`glass-panel p-4 relative border-${colors.border} ${
                anomaly.severity === 'degraded' ? 'opacity-80' : anomaly.severity === 'info' ? 'opacity-60' : ''
              }`}
            >
              <div className="absolute -left-[23px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-rose-500 z-10 flex items-center justify-center">
                <div className={`w-1.5 h-1.5 bg-${colors.bg} rounded-full`}></div>
              </div>

              <div className="flex justify-between items-start mb-2">
                <span className={`text-${colors.text} font-mono text-[10px] font-bold tracking-widest uppercase`}>
                  {anomaly.type}
                </span>
                <span className="text-slate-500 font-mono text-[9px]">{anomaly.time}</span>
              </div>

              <p className={`text-xs ${anomaly.severity === 'info' ? 'text-slate-500' : 'text-slate-300'} font-medium mb-3`}>
                {anomaly.description}
              </p>

              {anomaly.tags.length > 0 && (
                <div className="flex gap-2">
                  {anomaly.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className={`px-2 py-0.5 bg-${colors.bg}/10 text-${colors.text} text-[8px] font-mono border border-${colors.border}/30`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <button className="w-full py-4 border border-rose-500/30 text-rose-500 font-mono text-[10px] tracking-widest hover:bg-rose-500/10 transition-all uppercase mt-6">
        RESOLVE_ALL_ANOMALIES
      </button>
    </>
  )
}

export default AnomalyFeed