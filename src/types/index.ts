export type HealthStatus = 'healthy' | 'warning' | 'critical';

export type TimeRange = '1h' | '6h' | '24h' | '7d';

export interface Service {
  id: string;
  name: string;
  category: 'API' | 'Database' | 'Cache' | 'Worker' | 'Gateway' | 'Messaging';
  status: HealthStatus;
  region: string;
  uptimePct: number;
  latencyMs: number;
  errorRatePct: number;
  requestsPerMin: number;
  lastDeployedAt: string;
  version: string;
  description: string;
  dependencies: string[];
  sparkline: number[];
}

export interface MetricPoint {
  timestamp: string;
  timeLabel: string;
  responseTime: number;      // in ms (p95)
  requestVolume: number;     // requests/sec or req/min
  errorRate: number;         // percentage
  cpuUsage: number;          // %
  memoryUsage: number;       // %
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  message: string;
  author: string;
  role: string;
  type: 'investigating' | 'identified' | 'monitoring' | 'resolved' | 'update';
}

export interface Incident {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  affectedServiceId: string;
  affectedServiceName: string;
  createdAt: string;
  updatedAt: string;
  acknowledged: boolean;
  commander: {
    name: string;
    avatar: string;
    email: string;
  };
  description: string;
  rootCause?: string;
  impact: string;
  timeline: TimelineEvent[];
}

export interface Alert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  serviceId: string;
  serviceName: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
  metricName: string;
  threshold: string;
  currentValue: string;
}

export interface RegionalTraffic {
  regionCode: string;
  regionName: string;
  location: string;
  flag: string;
  requestRate: number;      // req/sec
  avgLatencyMs: number;
  errorRatePct: number;
  status: 'optimal' | 'degraded';
}

export interface AnalyticsHeatmapCell {
  hour: string;
  serviceId: string;
  serviceName: string;
  latencyMs: number;
  status: HealthStatus;
}
