import React from 'react';

const NewProtocolForm = () => {
  return (
    <section className="mb-16">
      <div className="glass-panel neon-border-orange p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline font-bold text-xl text-tertiary-fixed-dim flex items-center gap-3 uppercase">
            <span className="material-symbols-outlined text-[#FF8C00]">add_moderator</span>
            NEW PROTOCOL
          </h2>
          <span className="font-mono text-[10px] text-outline opacity-40">ENCRYPTION: AES-256-GCM</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Target Origin */}
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-primary-container uppercase tracking-widest">Target_Origin</label>
            <input
              type="text"
              placeholder="NODE_ID_0X441"
              className="w-full bg-transparent border-0 border-b border-primary-container/20 focus:border-primary-container focus:ring-0 font-mono text-on-surface py-2 transition-all outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="font-mono text-[10px] text-primary-container uppercase tracking-widest">Trigger_Condition</label>
            <select className="w-full bg-transparent border-0 border-b border-primary-container/20 focus:border-primary-container focus:ring-0 font-mono text-on-surface py-2 transition-all outline-none appearance-none">
              <option className="bg-[#050505]">PACKET_LOSS &gt; 15%</option>
              <option className="bg-[#050505]">LATENCY_SPIKE &gt; 500MS</option>
              <option className="bg-[#050505]">UNAUTHORIZED_ACCESS_ATTEMPT</option>
            </select>
          </div>

          <div className="space-y-4">
            <label className="font-mono text-[10px] text-primary-container uppercase tracking-widest">Communication_Relay</label>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="channel" className="hidden peer" />
                <div className="w-4 h-4 border border-primary-container peer-checked:bg-primary-container transition-all"></div>
                <span className="font-headline text-xs text-outline group-hover:text-primary-container transition-all">SLACK_HOOK</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="channel" defaultChecked className="hidden peer" />
                <div className="w-4 h-4 border border-primary-container peer-checked:bg-primary-container transition-all"></div>
                <span className="font-headline text-xs text-outline group-hover:text-primary-container transition-all">SECURE_EMAIL</span>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-mono text-[10px] text-primary-container uppercase tracking-widest">Destination_Node</label>
            <input
              type="text"
              placeholder="admin@sentinel.core"
              className="w-full bg-transparent border-0 border-b border-primary-container/20 focus:border-primary-container focus:ring-0 font-mono text-on-surface py-2 transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button className="cta-gradient text-white px-10 py-3 font-headline font-bold tracking-widest text-sm hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2">
            ACTIVATE PROTOCOL <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewProtocolForm;