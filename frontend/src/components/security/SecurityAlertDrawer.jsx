import React, { useState } from 'react';

const SecurityAlertDrawer = () => {
  const [activeTab, setActiveTab] = useState('critical');

  const alerts = {
    critical: [
      { id: '#AX-449', time: '14:02:11', title: 'UNAUTHORIZED_UDP_FLOOD', desc: 'ORIGIN: 192.x.x.x -> PORT 8080. SEVERITY: HIGH.' },
      { id: '#AX-450', time: '14:05:44', title: 'HEARTBEAT_TIMEOUT', desc: 'NODE: OMEGA_01 IS UNRESPONSIVE.' },
    ],
    warnings: [],
    info: [],
  };

  const currentAlerts = alerts[activeTab] || [];

  return (
    <aside className="fixed right-0 top-0 h-full w-80 border-l border-error/30 bg-[#050505]/80 backdrop-blur-2xl flex flex-col z-[100]">
      <div className="p-6 border-b border-error/20">
        <div className="flex items-center gap-3 mb-1">
          <span className="material-symbols-outlined text-error">error</span>
          <h2 className="font-headline font-bold text-error uppercase tracking-widest">ALERT_FEED</h2>
        </div>
        <p className="font-mono text-[10px] text-error opacity-70">CRITICAL_ANOMALIES_DETECTED</p>
      </div>

      <nav className="flex border-b border-error/10">
        <button
          onClick={() => setActiveTab('critical')}
          className={`flex-1 py-3 font-headline text-[10px] font-bold transition-all ${
            activeTab === 'critical'
              ? 'text-error bg-error/5 border-b-2 border-error'
              : 'text-slate-500 hover:bg-error/5'
          }`}
        >
          CRITICAL
        </button>
        <button
          onClick={() => setActiveTab('warnings')}
          className={`flex-1 py-3 font-headline text-[10px] font-bold transition-all ${
            activeTab === 'warnings'
              ? 'text-error bg-error/5 border-b-2 border-error'
              : 'text-slate-500 hover:bg-error/5'
          }`}
        >
          WARNINGS
        </button>
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-3 font-headline text-[10px] font-bold transition-all ${
            activeTab === 'info'
              ? 'text-error bg-error/5 border-b-2 border-error'
              : 'text-slate-500 hover:bg-error/5'
          }`}
        >
          INFO
        </button>
      </nav>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {currentAlerts.map((alert, idx) => (
          <div key={idx} className="p-3 border-l-2 border-error bg-error/5 space-y-1">
            <div className="flex justify-between font-mono text-[10px]">
              <span className="text-error">ID: {alert.id}</span>
              <span className="text-outline">{alert.time}</span>
            </div>
            <p className="text-xs font-bold font-headline text-on-surface">{alert.title}</p>
            <p className="text-[10px] font-mono text-outline leading-tight">{alert.desc}</p>
          </div>
        ))}
        {currentAlerts.length === 0 && (
          <div className="text-center text-slate-500 text-xs py-8">No alerts in this category</div>
        )}
      </div>

      <div className="p-4 border-t border-error/10 bg-error/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-error/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-error text-sm">smart_toy</span>
          </div>
          <div>
            <p className="text-[10px] font-headline font-bold text-error">Notification Engine</p>
            <p className="text-[8px] font-mono text-outline">STATUS: MONITORING</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SecurityAlertDrawer;