import React from 'react';
import DiagnosticHeader from '../components/diagnostic/DiagnosticHeader';
import ProbeSuite from '../components/diagnostic/ProbeSuite';
import OnDemandRunner from '../components/diagnostic/OnDemandRunner';
import DiagnosticHistory from '../components/diagnostic/DiagnosticHistory';
import AlertFeedDrawer from '../components/AlertFeedDrawer';
import BackgroundGrid from '../components/BackgroundGrid';
import TopNavBar from '../components/TopNavBar';

const DiagnosticPage = () => {

  return (
    <>
      <AlertFeedDrawer />
      <TopNavBar title="MISSION_CONTROL: DIAGNOSTIC INTELLIGENCE"  />

      <main className="pt-24 px-8 pb-12">
        <DiagnosticHeader />
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-4 space-y-8">
            <ProbeSuite />
          </div>
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <OnDemandRunner />
            <DiagnosticHistory />
          </div>
        </div>
      </main>
      <BackgroundGrid />
    </>
  );
};

export default DiagnosticPage;