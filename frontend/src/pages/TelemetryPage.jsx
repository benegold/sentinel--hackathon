import React from 'react';
import TelemetryHeader from '../components/telemetry/TelemetryHeader';
import LiveMetrics from '../components/telemetry/LiveMetrics';
import NodeSelector from '../components/telemetry/NodeSelector';
import MetricSparklines from '../components/telemetry/MetricSparklines';
import TelemetryEventStream from '../components/telemetry/TelemetryEventStream';
import ThresholdConfig from '../components/telemetry/ThresholdConfig';
import AlertFeedDrawer from '../components/AlertFeedDrawer';
import BackgroundGrid from '../components/BackgroundGrid';
import TopNavBar from '../components/TopNavBar';

const TelemetryPage = () => {

  return (
    <>
      <AlertFeedDrawer />
      <TopNavBar title="MISSION_CONTROL: REAL-TIME TELEMETRY" />
      <main className="pt-24 px-8 pb-12" >
        <TelemetryHeader />
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <LiveMetrics />
            <MetricSparklines />
            <TelemetryEventStream />
          </div>
          <div className="col-span-12 lg:col-span-4 space-y-8">
            <NodeSelector />
            <ThresholdConfig />
          </div>
        </div>
      </main>
      <BackgroundGrid />
    </>
  );
};

export default TelemetryPage;