import React, { useState } from 'react';
import { useNotification } from '../hooks/useNotification';

const NotificationDrawer = () => {
  const { isDrawerOpen, closeDrawer } = useNotification();
  const [activeTab, setActiveTab] = useState('critical');

  const notifications = {
    critical: [
      {
        icon: 'lightning_stand',
        title: 'CORE BREACH ATTEMPT',
        time: '02:14:45',
        description: 'Unauthorized packet injection detected in sub-sector 04. System firewall holding at 14%.',
        tags: ['ANOMALY_0x00', 'PRIORITY: HIGH'],
        color: 'rose',
      },
     ],
    warnings: [
      {
        icon: 'satellite',
        title: 'SIGNAL DEGRADATION',
        time: '01:55:02',
        description: 'Orbital relay 09 reporting 15% packet loss due to solar flare activity.',
        tags: [],
        color: 'orange',
      },
    ],
    info: [
      {
        icon: 'check',
        title: 'NODE_RECOVERY_SUCCESS',
        time: '01:20:11',
        description: 'External node cluster "ORION" has successfully re-synced with the main frame.',
        tags: [],
        color: 'green',
      },
      {
        icon: 'info',
        title: 'SYSTEM_OPTIMIZED',
        time: '00:45:33',
        description: 'Automated cleanup complete. 4.2GB cache purged from redundant storage banks.',
        tags: [],
        color: 'cyan',
      },
    ],
  };

  const currentNotifications = notifications[activeTab] || [];

  return (
    <>
      {/* Overlay */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[100] transition-opacity"
          onClick={closeDrawer}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full sm:w-[380px] border-l border-cyan-500/30 glass-panel cyan-glow-left z-[101] flex flex-col transition-transform duration-300 ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-cyan-500/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-cyan-400 font-mono font-bold tracking-tighter text-lg">INCOMING SIGNALS</h2>
            <button onClick={closeDrawer} className="text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <button className="px-3 py-1.5 border border-outline-variant/40 text-[10px] font-bold tracking-widest text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all font-headline uppercase">
              MARK ALL READ
            </button>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-rose-500"></span>
              <span className="w-1.5 h-1.5 bg-orange-500"></span>
              <span className="w-1.5 h-1.5 bg-green-500"></span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-cyan-500/10">
          {['critical', 'warnings', 'info'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 flex items-center justify-center gap-2 font-headline font-bold text-xs uppercase transition-all ${
                activeTab === tab
                  ? `text-${tab === 'critical' ? 'rose' : tab === 'warnings' ? 'orange' : 'cyan'}-500 bg-${tab === 'critical' ? 'rose' : tab === 'warnings' ? 'orange' : 'cyan'}-500/5 border-b-2 border-${tab === 'critical' ? 'rose' : tab === 'warnings' ? 'orange' : 'cyan'}-500`
                  : 'text-slate-500 hover:bg-rose-500/10'
              }`}
            >
              <span className="material-symbols-outlined text-sm">
                {tab === 'critical' ? 'error' : tab === 'warnings' ? 'warning' : 'info'}
              </span>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {currentNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 opacity-40">
              <div className="relative mb-6">
                <span className="material-symbols-outlined text-6xl text-cyan-400">radar</span>
                <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-ping"></div>
              </div>
              <p className="text-cyan-400 font-headline font-bold text-xs tracking-[0.2em] uppercase">
                ALL CLEAR. NO INCOMING SIGNALS.
              </p>
            </div>
          ) : (
            currentNotifications.map((note, idx) => (
              <div
                key={idx}
                className={`relative p-4 ${
                  activeTab === 'critical'
                    ? 'bg-rose-500/5 border-l-2 border-rose-500 shadow-[inset_0_0_20px_rgba(255,59,92,0.1)]'
                    : activeTab === 'info'
                    ? 'bg-cyan-400/5 border-l-2 border-cyan-400'
                    : 'bg-transparent border border-outline-variant/10 hover:border-orange-500/40'
                } transition-all group`}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <span className={`material-symbols-outlined text-xl text-${note.color === 'green' ? 'emerald' : note.color}-500`}>
                      {note.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-white font-bold text-sm tracking-tight leading-tight">{note.title}</h3>
                      <span className="text-[10px] font-mono text-cyan-400">{note.time}</span>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed mb-3">{note.description}</p>
                    {note.tags.length > 0 && (
                      <div className="flex gap-2">
                        {note.tags.map((tag, i) => (
                          <span
                            key={i}
                            className={`px-2 py-0.5 ${
                              activeTab === 'critical'
                                ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                                : 'bg-cyan-400/20 text-cyan-400 border-cyan-400/30'
                            } text-[8px] font-bold tracking-tighter border`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-cyan-500/10 bg-[#050505]/40 text-center">
          <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest">End of Stream — Synchronized 1.2ms ago</p>
        </div>
      </div>
    </>
  );
};

export default NotificationDrawer;