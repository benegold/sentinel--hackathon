import React, { useState } from 'react';
import SettingsSidebar from '../components/settings/SettingsSidebar';
import IntegrationsPanel from '../components/settings/IntegrationsPanel';
import ApiAccessPanel from '../components/settings/ApiAccessPanel';
import DangerZonePanel from '../components/settings/DangerZonePanel';

const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState('integrations');

  const renderContent = () => {
    switch (activeSection) {
      case 'integrations':
        return <IntegrationsPanel />;
      case 'api':
        return <ApiAccessPanel />;
      case 'danger':
        return <DangerZonePanel />;
      default:
        return <IntegrationsPanel />;
    }
  };

  return (
    <div className="pt-24 pb-12 px-10">
      <div className="mb-12 border-l-4 border-primary-fixed-dim pl-6">
        <h3 className="text-4xl font-headline font-bold text-gradient-cyan uppercase tracking-tight">
          OPERATOR CONFIG
        </h3>
        <p className="font-mono text-primary-fixed-dim/80 text-sm tracking-[0.2em] mt-1">
          SYSTEM PREFERENCES &amp; INTEGRATIONS
        </p>
      </div>

      {/* Layout Grid */}
      <div className="grid grid-cols-12 gap-8 items-start">
        <div className="col-span-3">
          <SettingsSidebar activeSection={activeSection} onSelect={setActiveSection} />
        </div>

        <div className="col-span-9 space-y-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;