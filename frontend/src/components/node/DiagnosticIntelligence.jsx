import React from 'react';

const DiagnosticIntelligence = () => {
  return (
    <div className="glass-panel p-8 border border-tertiary-fixed-dim/40 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-tertiary-fixed-dim"></div>
      <div className="flex items-start gap-6">
        <div className="p-3 bg-tertiary-fixed-dim/10 border border-tertiary-fixed-dim/20">
          <span className="material-symbols-outlined text-tertiary-fixed-dim text-3xl">psychology</span>
        </div>
        <div className="space-y-4">
          <h3 className="font-headline text-white text-lg font-bold uppercase tracking-tight">Diagnostic Intelligence</h3>
          <p className="font-body text-slate-300 text-sm leading-relaxed">
            Root cause detected: <span className="text-tertiary-fixed-dim font-bold">Upstream pipeline "crm_export_v2"</span> has failed to emit signals for 142 minutes. This has triggered a cascade staleness event in <span className="text-primary-fixed-dim font-bold">sales_raw</span>. Immediate intervention is required to maintain downstream TIER-1 reporting accuracy.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="bg-gradient-to-r from-secondary to-[#7C3AED] text-white px-6 py-3 font-headline font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(255,0,255,0.3)]">
              ESCALATE TO OWNER
            </button>
            <button className="border border-primary-fixed-dim text-primary-fixed-dim px-6 py-3 font-headline font-bold text-xs uppercase tracking-widest hover:bg-primary-fixed-dim/10 transition-all">
              RECALIBRATE METADATA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticIntelligence;