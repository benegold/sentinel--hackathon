import React from 'react';

const ProtocolRuleCard = ({ rule }) => {
  const borderClass = rule.active ? 'neon-border-success' : 'neon-border-inactive';
  const statusClass = rule.active
    ? 'bg-primary-container/10 text-primary-container border-primary-container/20'
    : 'bg-outline/10 text-outline border-outline/20';
  const switchPosition = rule.active ? 'right-1' : 'left-1';
  const switchBg = rule.active ? 'bg-primary-container' : 'bg-outline';

  return (
    <div className={`glass-panel ${borderClass} flex items-center justify-between p-6 group hover:bg-white/5 transition-all ${!rule.active && 'opacity-60'}`}>
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-2">
          <span className="font-headline font-bold text-on-surface tracking-wider">{rule.title}</span>
          <span className={`font-mono text-[10px] px-2 py-0.5 border uppercase ${statusClass}`}>
            {rule.active ? 'ACTIVE' : 'STANDBY'}
          </span>
        </div>
        <p className="font-mono text-sm text-primary-container opacity-80 uppercase tracking-tighter">
          {rule.description}
        </p>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          {rule.channels.map((channel, idx) => (
            <span
              key={idx}
              className={`material-symbols-outlined text-${rule.channelColors[idx]} text-xl`}
              style={idx === 0 && rule.channelColors[idx] === 'primary-container' ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {channel}
            </span>
          ))}
        </div>

        {/* Toggle Switch */}
        <div className="w-12 h-6 bg-primary-container/20 relative cursor-pointer">
          <div className={`absolute ${switchPosition} top-1 bottom-1 w-4 ${switchBg} shadow-[0_0_8px_#00FFFF]`}></div>
        </div>

        <div className="flex items-center gap-4 border-l border-primary-container/10 pl-6">
          <button className="material-symbols-outlined text-outline hover:text-primary-container transition-all">edit</button>
          <button className="material-symbols-outlined text-outline hover:text-error transition-all">delete</button>
        </div>
      </div>
    </div>
  );
};

export default ProtocolRuleCard;