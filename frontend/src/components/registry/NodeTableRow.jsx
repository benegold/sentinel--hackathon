import React from 'react';
import { useNavigate } from 'react-router-dom';

const NodeTableRow = ({ node }) => {
  const navigate = useNavigate();

  const getHealthStyles = () => {
    switch (node.health) {
      case 'CRITICAL':
        return { bg: 'bg-rose-500/20', text: 'text-rose-500', border: 'border-rose-500/40' };
      case 'WARNING':
        return { bg: 'bg-orange-500/20', text: 'text-orange-500', border: 'border-orange-500/40' };
      case 'STABLE':
        return { bg: 'bg-emerald-500/20', text: 'text-emerald-500', border: 'border-emerald-500/40' };
      default:
        return { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/40' };
    }
  };

  const styles = getHealthStyles();
  const isCritical = node.health === 'CRITICAL';

  return (
    <tr
      className={`group relative ${isCritical ? 'bg-rose-500/[0.03] critical-row' : ''} hover:bg-cyan-500/5 transition-all cursor-pointer`}
      onClick={() => navigate(`/node/${node.name.toLowerCase()}`)}
    >
      <td className="py-5 px-6 font-mono text-xs font-bold flex items-center gap-3">
        <span className={`material-symbols-outlined text-sm ${isCritical ? 'text-rose-500 animate-pulse' : 'text-cyan-400'}`}>radar</span>
        <span className={isCritical ? 'text-rose-500' : 'text-cyan-400'}>{node.name}</span>
      </td>
      <td className="py-5 px-6 font-mono text-xs text-slate-300">{node.service}</td>
      <td className="py-5 px-6 font-mono text-xs text-slate-400">{node.owner}</td>
      <td className="py-5 px-6">
        <span className={`${styles.bg} ${styles.text} text-[9px] font-bold px-2 py-0.5 border ${styles.border} uppercase tracking-widest`}>
          {node.health}
        </span>
      </td>
      <td className="py-5 px-6 font-mono text-[11px] text-slate-500">{node.lastScan}</td>
      <td className="py-5 px-6 text-center font-mono text-xs font-bold">
        <span className={node.anomalies > 0 ? 'text-rose-500' : 'text-slate-500'}>{node.anomalies}</span>
      </td>
      <td className="py-5 px-6 text-right">
        <button className="group-hover:text-cyan-400 text-slate-600 transition-colors flex items-center gap-2 ml-auto font-mono text-[10px]">
          INSPECT <span className="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </td>
    </tr>
  );
};

export default NodeTableRow;