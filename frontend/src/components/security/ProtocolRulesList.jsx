import React from 'react';
import ProtocolRuleCard from './ProtocolRuleCard';

const rulesData = [
  {
    id: 1,
    title: 'THREAT_LEVEL_CRITICAL',
    description: 'IF SOURCE == EXTERNAL AND PACKET_TYPE == MALFORMED THEN DROP_CONNECTION',
    active: true,
    channels: ['satellite_alt', 'mail'],
    channelColors: ['outline', 'primary-container'],
  },
  {
    id: 2,
    title: 'LATENCY_WATCHDOG_BETA',
    description: 'IF NODE_LATENCY > 300MS RE-ROUTE_TO_SECONDARY_CORE',
    active: false,
    channels: ['chat_bubble', 'mail'],
    channelColors: ['primary-container', 'outline'],
  },
];

const ProtocolRulesList = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between mb-4 border-b border-primary-container/10 pb-2">
        <h3 className="font-headline font-bold text-outline text-xs tracking-widest uppercase">Active_Deployment_Rules</h3>
        <span className="font-mono text-[10px] text-primary-container">COUNT: {rulesData.length}</span>
      </div>

      {rulesData.map((rule) => (
        <ProtocolRuleCard key={rule.id} rule={rule} />
      ))}
    </section>
  );
};

export default ProtocolRulesList;