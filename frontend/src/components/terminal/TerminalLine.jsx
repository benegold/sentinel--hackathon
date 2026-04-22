import React from 'react';

const TerminalLine = ({ type, text }) => {
  let colorClass = 'text-cyan-400';
  if (type === 'error') colorClass = 'text-rose-500';
  if (type === 'input') colorClass = 'text-emerald-400';
  if (type === 'system') colorClass = 'text-slate-300';

  const lines = text.split('\n');

  return (
    <div className="font-mono text-xs leading-relaxed">
      {lines.map((line, idx) => (
        <div key={idx} className={colorClass}>
          {line}
        </div>
      ))}
    </div>
  );
};

export default TerminalLine;