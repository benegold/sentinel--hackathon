// src/components/PulseMatrix.jsx
import React from 'react'

const PulseMatrix = () => {
  const services = [
    { name: 'MySQL_PROD_A', status: 'OPTIMAL', load: '24.5%', extra: 'UPTIME: 312D 04H', statusColor: 'emerald' },
    { name: 'SNOWFLAKE_DW', status: 'LATENCY_WARNING', load: '88.2%', extra: 'QUEUE: 1.2K PKTS', statusColor: 'rose' },
    { name: 'REDIS_CACHE_01', status: 'MAINTENANCE', load: '12.0%', extra: 'SYNC: 92.4%', statusColor: 'amber' },
    { name: 'ELASTIC_SEARCH', status: 'OPTIMAL', load: '45K/S', extra: 'INDEX: 4.2B DOCS', statusColor: 'emerald' },
    { name: 'KAFKA_CLUSTER_X', status: 'OPTIMAL', load: '1.8GB/S', extra: 'LAG: 0.002MS', statusColor: 'emerald' },
    { name: 'S3_ARCHIVE_OFF', status: 'STANDBY', load: '100%', extra: 'ACCESS: R/W', statusColor: 'slate', inactive: true },
  ]

  const statusColors = {
    emerald: 'emerald-500',
    rose: 'rose-500',
    amber: 'amber-500',
    slate: 'slate-800',
  }

  return (
    <section>
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-headline font-bold text-cyan-400 tracking-widest text-sm uppercase">
          PULSE_MATRIX
        </h2>
        <div className="h-[1px] flex-1 bg-cyan-500/20"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((service, idx) => (
          <div
            key={idx}
            className={`glass-panel p-5 border-l-2 border-l-${statusColors[service.statusColor]} ${
              service.inactive ? 'opacity-60' : ''
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`font-mono text-${service.inactive ? 'slate-600' : 'cyan-400'} text-xs`}>
                {service.name}
              </span>
              <div
                className={`w-2 h-2 bg-${statusColors[service.statusColor]} rounded-full shadow-[0_0_8px_${
                  service.statusColor === 'emerald'
                    ? '#00FF88'
                    : service.statusColor === 'rose'
                    ? '#FF3B5C'
                    : '#FF8C00'
                }]`}
              ></div>
            </div>
            <div className={`font-mono text-[9px] ${service.inactive ? 'text-slate-600' : 'text-slate-500'} space-y-1`}>
              <div>STATUS: {service.status}</div>
              <div>LOAD: {service.load}</div>
              <div>{service.extra}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PulseMatrix