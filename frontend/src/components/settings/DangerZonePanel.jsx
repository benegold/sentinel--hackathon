import React from 'react';

const DangerZonePanel = () => {
  return (
    <div className="danger-panel glow-border-error p-8">
      <div className="flex items-center gap-3 mb-4">
        <span className="material-symbols-outlined text-error">dangerous</span>
        <h4 className="font-headline font-bold text-lg text-error tracking-wider uppercase">DANGER ZONE</h4>
      </div>

      <div className="bg-surface-container-lowest/40 border-l-2 border-error p-4 mb-8">
        <p className="font-mono text-xs text-error/90 leading-relaxed uppercase tracking-tighter">
          WARNING: ACTIONS IN THIS SECTION ARE IRREVERSIBLE. PROCEED WITH EXTREME CAUTION.
          UNAUTHORIZED SYSTEM MODIFICATION MAY CAUSE CASCADING NODE FAILURES.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <h5 className="font-headline font-bold text-xs text-on-surface uppercase tracking-widest">
              PURGE_SYSTEM_CACHE
            </h5>
            <p className="text-[11px] text-outline mt-1">
              Clears all telemetry logs and diagnostic histories older than 24 hours.
            </p>
          </div>
          <button className="w-fit border border-error text-error font-headline font-bold text-[10px] tracking-widest uppercase px-6 py-2 hover:bg-error hover:text-on-error transition-all">
            INITIATE_PURGE
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h5 className="font-headline font-bold text-xs text-on-surface uppercase tracking-widest">
              RESET_OPERATOR_CONFIG
            </h5>
            <p className="text-[11px] text-outline mt-1">
              Reverts all preferences to system default values and disconnects integrations.
            </p>
          </div>
          <button className="w-fit border border-error text-error font-headline font-bold text-[10px] tracking-widest uppercase px-6 py-2 hover:bg-error hover:text-on-error transition-all">
            HARD_RESET
          </button>
        </div>
      </div>
    </div>
  );
};

export default DangerZonePanel;