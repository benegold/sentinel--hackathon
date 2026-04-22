import React from 'react';
import StatsGrid from '../components/dashboard/StatsGrid';
import GlobalTrustScore from '../components/dashboard/GlobalTrustScore';
import PulseMatrix from '../components/dashboard/PulseMatrix';
import AnomalyFeed from '../components/dashboard/AnomalyFeed';
import FloatingActionButton from '../components/dashboard/FloatingActionButton';
import TopNavBar from '../components/TopNavBar';

const MissionControl = () => {
  return (
    <div className="relative min-h-screen ">
      <TopNavBar title="MISSION_CONTROL: REAL-TIME DATA INTELLIGENCE" showVersion={true} />
      <main className="pt-20 sm:pt-24 pb-8 sm:pb-12">
        <StatsGrid />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="lg:col-span-8 space-y-8 md:space-y-12">
            <GlobalTrustScore />
            <PulseMatrix />
          </div>
          <aside className="lg:col-span-4 space-y-6">
            <AnomalyFeed />
          </aside>
        </div>
      </main>
      <FloatingActionButton />
    </div>
  );
};

export default MissionControl;