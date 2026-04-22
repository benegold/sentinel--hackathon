import React from 'react';

const SettingsSidebar = ({ activeSection, onSelect }) => {
  const sections = [
    { id: 'profile', label: 'OPERATOR PROFILE', icon: 'person' },
    { id: 'integrations', label: 'INTEGRATIONS', icon: 'extension' },
    { id: 'notifications', label: 'NOTIFICATIONS', icon: 'notifications' },
    { id: 'display', label: 'DISPLAY', icon: 'monitor' },
    { id: 'api', label: 'API ACCESS', icon: 'code' },
  ];

  return (
    <div className="glass-panel p-2 space-y-2">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => onSelect(section.id)}
          className={`w-full flex items-center justify-between px-4 py-3 transition-all group ${
            activeSection === section.id
              ? 'bg-primary-fixed-dim/10 text-primary-fixed-dim border-l-2 border-primary-fixed-dim glow-border-cyan'
              : 'text-outline hover:bg-white/5'
          }`}
        >
          <span className="font-headline font-bold text-xs tracking-widest uppercase">
            {section.label}
          </span>
          <span
            className={`material-symbols-outlined text-sm ${
              activeSection === section.id ? 'text-primary-fixed-dim' : 'opacity-50'
            }`}
          >
            {section.icon}
          </span>
        </button>
      ))}
      <div className="pt-4 mt-4 border-t border-outline-variant/30">
        <button
          onClick={() => onSelect('danger')}
          className={`w-full flex items-center justify-between px-4 py-3 transition-all group ${
            activeSection === 'danger'
              ? 'bg-error/10 text-error border-l-2 border-error'
              : 'text-error hover:bg-error/5'
          }`}
        >
          <span className="font-headline font-bold text-xs tracking-widest uppercase">
            DANGER ZONE
          </span>
          <span className="material-symbols-outlined text-sm">warning</span>
        </button>
      </div>
    </div>
  );
};

export default SettingsSidebar;