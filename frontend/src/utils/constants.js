export const nodeData = {
  name: "sales_raw",
  custodian: "ADMIN_CENTRAL_UNIT_09",
  lastModified: "2023-11-24 04:12:88 UTC",
  cluster: "US-EAST-01",
  provider: "SNOWFLAKE",
  encrypted: true,
  replication: "3-WAY",
  rowCount: { current: 4.2, max: 10 },
  freshnessDeadline: "02:22:45",
  uptime: "99.9%",
};

export const probes = [
  {
    id: "0x982",
    name: "Schema Integrity",
    status: "Nominal",
    percentage: 90,
    icon: "verified",
    color: "primary-fixed-dim",
    barColor: "primary-fixed-dim",
  },
  {
    id: "0x114",
    name: "Freshness Latency",
    status: "Stale_Warning",
    percentage: 12,
    icon: "error",
    color: "error",
    barColor: "error",
  },
  {
    id: "0x442",
    name: "Cardinality Match",
    status: "Within_Threshold",
    percentage: 78,
    icon: "query_stats",
    color: "primary-fixed-dim",
    barColor: "primary-fixed-dim",
  },
];

export const alerts = [
  {
    id: 1,
    level: "Critical",
    title: "Primary Pipeline Failure",
    description: "Upstream node sales_v3 has stopped emitting parity bits.",
    timestamp: "12:44:02",
    color: "error",
  },
  {
    id: 2,
    level: "Warning",
    title: "Latency Threshold Breach",
    description: "Mean response time exceeded 450ms on Node_049.",
    timestamp: "12:30:11",
    color: "tertiary-fixed-dim",
  },
  {
    id: 3,
    level: "Info",
    title: "System Re-index Complete",
    description: "Archive nodes successfully updated to V.2.0.4.",
    timestamp: "12:00:00",
    color: "primary-fixed-dim",
  },
];

export const diagnostic = {
  rootCause: "Upstream pipeline \"crm_export_v2\" has failed to emit signals for 142 minutes.",
  effect: "cascade staleness event in sales_raw",
  recommendation: "Immediate intervention required to maintain downstream TIER-1 reporting accuracy.",
};