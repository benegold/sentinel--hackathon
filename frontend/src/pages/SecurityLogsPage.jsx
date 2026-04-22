import React from 'react';
import NewProtocolForm from '../components/security/NewProtocolForm';
import ProtocolRulesList from '../components/security/ProtocolRulesList';
import AlertFeedDrawer from '../components/AlertFeedDrawer';
import BackgroundGrid from '../components/BackgroundGrid';
import TopNavBar from '../components/TopNavBar';

const SecurityLogsPage = () => {
  return (
    <>
      <TopNavBar title="Sentinel Protocols: Anomaly Response Rules" />
      <BackgroundGrid />
      <main className="pt-16 min-h-screen">
        <div className="p-8 max-w-6xl mx-auto">
          <header className="mb-12 relative">
            <div className="absolute -left-12 top-0 h-full w-1 bg-gradient-to-b from-primary-container to-transparent opacity-50"></div>
            <h1 className="text-5xl font-headline font-bold italic tracking-[0.1em] gradient-text uppercase">
              SENTINEL PROTOCOLS
            </h1>
            <p className="font-mono text-primary-container mt-2 tracking-[0.2em] text-sm opacity-80 uppercase">
              DEFINE ANOMALY RESPONSE RULES
            </p>
          </header>

          <NewProtocolForm />
          <ProtocolRulesList />
        </div>
      </main>
    </>
  );
};

export default SecurityLogsPage;