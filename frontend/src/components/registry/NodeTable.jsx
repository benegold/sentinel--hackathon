import React from 'react';
import NodeTableRow from './NodeTableRow';

const nodesData = [
  {
    name: 'ALPHA-CORE-01',
    service: 'NEURAL_RELAY',
    owner: 'SYS_ADMIN_01',
    health: 'CRITICAL',
    lastScan: '14:02:11.45',
    anomalies: 12,
  },
  {
    name: 'DELTA-PROC-77',
    service: 'DATA_MINER',
    owner: 'BOT_CLUSTER_B',
    health: 'STABLE',
    lastScan: '14:00:03.12',
    anomalies: 0,
  },
  {
    name: 'SIGMA-GATE-09',
    service: 'FIREWALL_L3',
    owner: 'SEC_PROTO_0X',
    health: 'WARNING',
    lastScan: '13:58:22.90',
    anomalies: 2,
  },
  {
    name: 'EPSILON-VOID-X',
    service: 'SHADOW_NODE',
    owner: 'EXTERNAL_USR',
    health: 'SYNCING',
    lastScan: '13:55:10.00',
    anomalies: 0,
  },
  {
    name: 'ZETA-LINK-55',
    service: 'COMMS_ARRAY',
    owner: 'SYS_ADMIN_01',
    health: 'STABLE',
    lastScan: '13:42:01.22',
    anomalies: 0,
  },
];

const NodeTable = () => {
  return (
    <div className="bg-[#0A0F1E]/40 backdrop-blur-md border border-cyan-500/10 overflow-hidden relative">
      <div className="absolute inset-0 scanline pointer-events-none opacity-20"></div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-cyan-500/20 bg-cyan-500/5">
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase">Node Name</th>
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase">Service</th>
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase">Owner</th>
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase">Health Status</th>
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase">Last Scan</th>
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase text-center">Anomalies</th>
            <th className="py-4 px-6 font-mono text-[10px] text-cyan-400 tracking-widest uppercase text-right">Action</th>
           </tr>
        </thead>
        <tbody className="divide-y divide-cyan-500/5">
          {nodesData.map((node, idx) => (
            <NodeTableRow key={idx} node={node} />
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="mt-4 flex justify-between items-center px-2 py-4">
        <div className="text-[10px] font-mono text-slate-600 uppercase tracking-tighter">
          DISPLAYING 01-05 OF 1402 REGISTERED NODES
        </div>
        <div className="flex gap-2">
          <button className="w-8 h-8 border border-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all">
            <span className="material-symbols-outlined text-sm">keyboard_double_arrow_left</span>
          </button>
          <button className="w-8 h-8 border border-cyan-400 bg-cyan-400/10 flex items-center justify-center text-cyan-400 font-mono text-xs">01</button>
          <button className="w-8 h-8 border border-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all font-mono text-xs">02</button>
          <button className="w-8 h-8 border border-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all font-mono text-xs">03</button>
          <button className="w-8 h-8 border border-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all">
            <span className="material-symbols-outlined text-sm">keyboard_double_arrow_right</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NodeTable;