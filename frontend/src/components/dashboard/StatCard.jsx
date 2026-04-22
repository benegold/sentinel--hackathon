import React from 'react'

const StatCard = ({ title, value, unit, color, accentColor, showProgress, progressValue, alert }) => {
  const colorMap = {
    cyan: 'cyan-400',
    green: '#00FF88',
    rose: 'rose-500',
    orange: 'orange-500',
  }
  
  const borderColor = colorMap[color] || accentColor
  
  return (
    <div className="glass-panel p-6 relative overflow-hidden group">
      <div className={`absolute top-0 left-0 w-1 h-full bg-${borderColor} shadow-[0_0_10px_${borderColor === 'cyan-400' ? '#00FFFF' : borderColor}]`}></div>
      
      <div className="font-headline text-[10px] tracking-[0.2em] text-slate-400 mb-2 truncate">
        {title}
        {alert && <span className="text-rose-500 font-bold animate-pulse ml-2">▲ ATTENTION</span>}
      </div>
      
      {showProgress ? (
        <div className="flex justify-between items-center">
          <div>
            <div className="text-4xl font-bold font-headline" style={{ color: borderColor }}>
              {value}{unit}
            </div>
          </div>
          <div className="relative w-12 h-12">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                className="stroke-slate-800 fill-none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                strokeWidth="3"
              ></path>
              <path
                className="fill-none"
                style={{ stroke: borderColor }}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                strokeDasharray={`${progressValue}, 100`}
                strokeWidth="3"
              ></path>
            </svg>
          </div>
        </div>
      ) : (
        <div className="flex items-baseline gap-2">
          <span className={`text-4xl font-bold font-headline text-${borderColor} group-hover:drop-shadow-[0_0_8px_${borderColor === 'cyan-400' ? '#00FFFF' : borderColor}] transition-all`}>
            {value}
          </span>
          {unit && <span className="text-xs text-slate-500 font-mono">{unit}</span>}
        </div>
      )}
    </div>
  )
}

export default StatCard