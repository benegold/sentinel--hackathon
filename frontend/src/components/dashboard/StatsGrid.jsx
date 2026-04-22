import React from 'react'
import StatCard from './StatCard'

const StatsGrid = () => {
  const stats = [
    {
      title: 'MONITORED ASSETS',
      value: '42',
      unit: 'NODE_COUNT',
      color: 'cyan',
      accentColor: 'cyan-400',
    },
    {
      title: 'GLOBAL TRUST INDEX',
      value: '87',
      unit: '%',
      color: 'green',
      accentColor: '#00FF88',
      showProgress: true,
      progressValue: 87,
    },
    {
      title: 'CRITICAL ANOMALIES',
      value: '05',
      unit: '',
      color: 'rose',
      accentColor: 'rose-500',
      alert: true,
    },
    {
      title: 'STALE PIPELINES',
      value: '03',
      unit: '',
      color: 'orange',
      accentColor: 'orange-500',
    },
  ]

  return (
     <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
      {stats.map((stat, idx) => (
        <StatCard key={idx} {...stat} />
      ))}
    </section>
  )
}

export default StatsGrid