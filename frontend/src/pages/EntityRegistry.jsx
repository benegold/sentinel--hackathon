import React from 'react';
import NodeStatsHeader from '../components/registry/NodeStatsHeader';
import NodeFilterBar from '../components/registry/NodeFilterBar';
import NodeTable from '../components/registry/NodeTable';
import BackgroundGrid from '../components/BackgroundGrid';
import AlertFeedDrawer from '../components/AlertFeedDrawer';
import BackgroundEffects from '../components/BackgroundEffects';
import TopNavBar from '../components/TopNavBar';

const EntityRegistry = () => {
  return (
    <>
      <TopNavBar title="Asset List Entity Registry"/>
      <BackgroundEffects />
      <main className=" pt-16 h-screen overflow-y-auto relative z-10 bg-[#050505]">
        <section className="p-8 pb-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-4xl font-headline font-bold italic tracking-[0.1em] gradient-text uppercase mb-1">
                ENTITY REGISTRY
              </h2>
              <p className="font-mono text-cyan-400 text-glow-cyan">ALL MONITORED NODES // SUB-SECTOR-7</p>
            </div>
            <NodeStatsHeader />
          </div>
          <NodeFilterBar />
        </section>
        <section className="p-8 pt-0">
          <NodeTable />
        </section>
      </main>
      <BackgroundGrid />
      <div className="fixed inset-0 crt-overlay z-[60] pointer-events-none"></div>
    </>
  );
};

export default EntityRegistry;