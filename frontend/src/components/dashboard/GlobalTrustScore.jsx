import React from 'react'

const GlobalTrustScore = () => {
  const radius = 120
  const circumference = 2 * Math.PI * radius
  const value = 87
  const offset = circumference - (value / 100) * circumference

  return (
    <section className="glass-panel p-6 sm:p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden border-cyan-500/5 min-h-[300px] sm:min-h-[400px]">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          className="w-full h-full object-cover"
          alt="Digital network background"
          src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTcycWl0d3JhbDNpODB5Nm55bjdqdnB4amNibG8wZmUyOWZ0NmtqaiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/wR4bJk4jF5Tl6/giphy.gif"
        />
      </div>

      {/* Radar Dish Visual */}
      <div className="relative z-10 w-64 h-64 flex items-center justify-center">
        <div className="absolute inset-0 border border-cyan-400/20 rounded-full"></div>
        <div className="absolute inset-4 border border-cyan-400/10 rounded-full"></div>
        <div className="absolute inset-8 border border-cyan-400/5 rounded-full"></div>
        <div className="absolute w-full h-[1px] bg-cyan-400/20 rotate-45"></div>
        <div className="absolute w-full h-[1px] bg-cyan-400/20 -rotate-45"></div>

        {/* Arc Gauge */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <defs>
            <linearGradient id="cyan-magenta-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00FFFF" />
              <stop offset="100%" stopColor="#FF00FF" />
            </linearGradient>
          </defs>
          <circle
            cx="128"
            cy="128"
            fill="transparent"
            r="120"
            stroke="#1e293b"
            strokeWidth="4"
          />
          <circle
            cx="128"
            cy="128"
            fill="transparent"
            r="120"
            stroke="url(#cyan-magenta-grad)"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>

        <div className="text-center">
          <span className="text-7xl font-headline font-bold text-gradient-cyan block leading-none">
            87
          </span>
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 mt-2 block uppercase">
            DATA TRUST INDEX
          </span>
        </div>
      </div>

      <div className="mt-8 flex gap-12 font-mono text-[10px] tracking-tighter">
        <div className="flex flex-col items-center">
          <span className="text-slate-500">PRECISION</span>
          <span className="text-cyan-400">99.98%</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-slate-500">RECALL</span>
          <span className="text-cyan-400">94.2%</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-slate-500">LATENCY</span>
          <span className="text-cyan-400">12MS</span>
        </div>
      </div>
    </section>
  )
}

export default GlobalTrustScore