import React from 'react';
import { Link } from 'react-router-dom';
import { useSidebar } from '../context/SidebarContext';
import NodeHeader from '../components/node/NodeHeader';
import DataQualityProbes from '../components/node/DataQualityProbes';
import FluxLineageGraph from '../components/node/FluxLineageGraph';
import DiagnosticIntelligence from '../components/node/DiagnosticIntelligence';
import NodeProfile from '../components/node/NodeProfile';
import AlertFeedDrawer from '../components/AlertFeedDrawer';
import BackgroundGrid from '../components/BackgroundGrid';
import TopNavBar from '../components/TopNavBar';

const NodeDetailPage = () => {
  const { isExpanded } = useSidebar();
  const leftMargin = isExpanded ? '16rem' : '5rem';

  return (
    <>
      <TopNavBar title="Node Detail: sales_raw" />

      <main className="pt-24 px-8 pb-12" style={{ marginLeft: leftMargin }}>
        <NodeHeader
          nodeName="sales_raw"
          tags={['PII', 'TIER-1', 'SNOWFLAKE']}
          custodian="ADMIN_CENTRAL_UNIT_09"
          lastModified="2023-11-24 04:12:88 UTC"
        />

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-3">
            <DataQualityProbes />
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-8">
            <FluxLineageGraph />
            <DiagnosticIntelligence />
          </div>
          <div className="col-span-12 lg:col-span-3 space-y-8">
            <NodeProfile />
          </div>
        </div>
      </main>

      <BackgroundGrid />
    </>
  );
};

export default NodeDetailPage;