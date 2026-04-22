import React from 'react';

const integrations = [
  {
    name: 'SLACK_NOTIFIER',
    version: 'v4.2.1',
    description: 'Connected to workspace: SENTINEL_COMMAND',
    icon: '',
    status: 'active',
  },
  {
    name: 'DIRECT_SMTP_UPLINK',
    version: '',
    description: 'admin@sentinel.sys // SSL/TLS Enabled',
    icon: 'mail', 
    status: 'active',
  },
  {
    name: 'PAGER_DUTY_ALERTS',
    version: '',
    description: 'No service key detected.',
    icon: '',
    status: 'offline',
  },
];

const IntegrationsPanel = () => {
  return (
    <div className="glass-panel p-8">
      <div className="flex items-center justify-between mb-8 border-b border-outline-variant/20 pb-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary-fixed-dim">hub</span>
          <h4 className="font-headline font-bold text-lg text-on-surface tracking-wider uppercase">
            ACTIVE INTEGRATIONS
          </h4>
        </div>
        <button className="text-[10px] font-mono border border-primary-fixed-dim/40 px-3 py-1 text-primary-fixed-dim hover:bg-primary-fixed-dim/10 transition-all">
          ADD_NEW_ENDPOINT
        </button>
      </div>

      <div className="space-y-4">
        {integrations.map((integration, idx) => {
          const isActive = integration.status === 'active';
          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-6 border ${
                isActive
                  ? 'bg-surface-container-lowest border-outline-variant/10'
                  : 'bg-surface-container-lowest/50 border-outline-variant/10 border-dashed'
              }`}
            >
              <div className="flex items-center gap-5">
                <div
                  className={`w-12 h-12 bg-surface-container-high border border-outline-variant/20 flex items-center justify-center ${
                    !isActive && 'opacity-50'
                  }`}
                >
                  {integration.icon.startsWith('http') ? (
                    <img src={integration.icon} alt={integration.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-outline text-3xl">
                      {integration.icon}
                    </span>
                  )}
                </div>
                <div className={!isActive ? 'opacity-50' : ''}>
                  <h5 className="font-headline font-bold text-sm text-on-surface">{integration.name}</h5>
                  <p className="font-mono text-xs text-outline">{integration.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <span
                  className={`flex items-center gap-2 text-[10px] font-mono ${
                    isActive ? 'text-[#00FF88]' : 'text-outline/50'
                  } uppercase`}
                >
                  {isActive && <span className="w-2 h-2 bg-[#00FF88] rounded-full"></span>}
                  {isActive ? 'ACTIVE_SYNC' : 'OFFLINE'}
                </span>
                <button
                  className={`font-headline font-bold text-[10px] tracking-widest uppercase px-6 py-2 transition-all ${
                    isActive
                      ? 'border border-outline-variant text-on-surface hover:bg-white hover:text-black'
                      : 'border border-primary-fixed-dim text-primary-fixed-dim hover:bg-primary-fixed-dim hover:text-black'
                  }`}
                >
                  {isActive ? 'CONFIGURE' : 'INITIALIZE'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IntegrationsPanel;