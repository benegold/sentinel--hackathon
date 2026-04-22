import React from 'react';
import FilterBar from '../components/archive/FilterBar';
import LogTable from '../components/archive/LogTable';
import ArchivePagination from '../components/archive/ArchivePagination';
import AlertFeedDrawer from '../components/AlertFeedDrawer';
import BackgroundEffects from '../components/BackgroundEffects';
import TopNavBar from '../components/TopNavBar';

const ArchivePage = () => {
  return (
    <div className="relative min-h-screen">

      <TopNavBar title="Temporal Archive: Anomaly Event Log" />

      <main className="pt-24 px-8 pb-12 relative">
        {/* Decorative grid */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: `linear-gradient(to right, #00FFFF 1px, transparent 1px), linear-gradient(to bottom, #00FFFF 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="mb-12 relative">
          <h1 className="text-5xl font-headline font-bold italic tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FF3B5C] drop-shadow-[2px_2px_0px_#00FFFF] mb-2">
            TEMPORAL ARCHIVE
          </h1>
          <p className="text-cyan-400 terminal-text font-medium text-sm tracking-[0.2em] uppercase">COMPLETE ANOMALY EVENT LOG // SECTOR_G14</p>
        </div>

        <FilterBar />
        <LogTable />
        <ArchivePagination />

        <div className="fixed bottom-4 right-84 text-cyan-400/20 pointer-events-none select-none text-[8px] space-y-1">
          <div>SYS_MONITOR_ACTIVE</div>
          <div>BUFFER_LOAD: [|||||||||||||||||] 92%</div>
          <div>ENCRYPTION: AES-4096-QUANTUM</div>
        </div>
      </main>
    </div>
  );
};

export default ArchivePage;