import React from 'react';

const logData = [
  { timestamp: '2024.05.20_14:22:01', entity: 'NODE_ALPHA_09', rule: 'PKT_INJECTION_DETECTED', channel: 'VLAN_102', status: 'FAILED', statusType: 'critical' },
  { timestamp: '2024.05.20_14:18:45', entity: 'USER_ID_0xFF12', rule: 'AUTH_HANDSHAKE', channel: 'WAN_SECURE', status: 'SENT', statusType: 'success' },
  { timestamp: '2024.05.20_14:15:10', entity: 'SYS_KERNEL_7', rule: 'UNEXPECTED_SHUTDOWN', channel: 'INTERNAL_BUS', status: 'FAILED', statusType: 'critical' },
  { timestamp: '2024.05.20_14:02:11', entity: 'GATEWAY_NORTH', rule: 'DNS_QUERIES_SYNC', channel: 'OPTIC_FIBER_B', status: 'SENT', statusType: 'success' },
  { timestamp: '2024.05.20_13:55:00', entity: 'STORAGE_UNIT_D', rule: 'CAPACITY_THRESHOLD_85%', channel: 'SAN_SWITCH_1', status: 'SENT', statusType: 'warning' },
  { timestamp: '2024.05.20_13:42:19', entity: 'PROX_SENSOR_04', rule: 'MOTION_LOG_EXPORT', channel: 'RF_MESH_NET', status: 'SENT', statusType: 'success' },
];

const LogTable = () => {
  // const getStatusColor = (type) => {
  //   if (type === 'critical') return 'rose-500';
  //   if (type === 'warning') return '#FF8C00';
  //   return 'emerald-500';
  // };

  const getTimestampColor = (type) => {
    if (type === 'critical') return 'text-rose-500';
    if (type === 'warning') return 'text-[#FF8C00]/70';
    return 'text-cyan-400/70';
  };

  return (
    <div className="glass-panel overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-cyan-500/20 bg-white/5">
            <th className="p-4 terminal-text text-[11px] text-cyan-400 font-bold uppercase tracking-widest">[TIMESTAMP]</th>
            <th className="p-4 terminal-text text-[11px] text-cyan-400 font-bold uppercase tracking-widest">[ENTITY]</th>
            <th className="p-4 terminal-text text-[11px] text-cyan-400 font-bold uppercase tracking-widest">[RULE TRIGGERED]</th>
            <th className="p-4 terminal-text text-[11px] text-cyan-400 font-bold uppercase tracking-widest">[CHANNEL]</th>
            <th className="p-4 terminal-text text-[11px] text-cyan-400 font-bold uppercase tracking-widest">[STATUS]</th>
            <th className="p-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cyan-500/5">
          {logData.map((row, idx) => (
            <tr
              key={idx}
              className={`group transition-all ${
                row.statusType === 'critical' ? 'hover:bg-rose-500/5 scanline-red' : 'hover:bg-cyan-500/5'
              }`}
            >
              <td className={`p-4 terminal-text text-xs font-medium ${getTimestampColor(row.statusType)}`}>
                {row.timestamp}
              </td>
              <td className="p-4 terminal-text text-xs text-white">{row.entity}</td>
              <td
                className={`p-4 terminal-text text-xs ${
                  row.statusType === 'critical' ? 'text-rose-500' : row.statusType === 'warning' ? 'text-[#FF8C00]' : 'text-slate-400'
                }`}
              >
                {row.rule}
              </td>
              <td className="p-4 terminal-text text-xs text-slate-400">{row.channel}</td>
              <td className="p-4">
                <span
                  className={`px-2 py-0.5 border text-[9px] font-bold ${
                    row.statusType === 'critical'
                      ? 'border-rose-500 text-rose-500 animate-pulse'
                      : row.statusType === 'warning'
                      ? 'border-[#FF8C00] text-[#FF8C00]'
                      : 'border-emerald-500 text-emerald-500'
                  }`}
                >
                  {row.status}
                </span>
              </td>
              <td className="p-4 text-right">
                <span
                  className={`material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity ${
                    row.statusType === 'critical' ? 'text-rose-500' : 'text-cyan-400'
                  }`}
                >
                  chevron_right
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LogTable;