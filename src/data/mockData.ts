import { Service, MetricPoint, Incident, Alert, RegionalTraffic, AnalyticsHeatmapCell } from '../types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'api-gateway',
    name: 'API Gateway',
    category: 'Gateway',
    status: 'healthy',
    region: 'us-east-1',
    uptimePct: 99.99,
    latencyMs: 42,
    errorRatePct: 0.04,
    requestsPerMin: 18450,
    lastDeployedAt: '12 minutes ago',
    version: 'v2.18.4',
    description: 'Edge entry point routing public HTTPS traffic, rate limiting, and JWT authentication termination.',
    dependencies: ['auth-service', 'redis-cache'],
    sparkline: [38, 40, 45, 41, 42, 44, 42, 43, 40, 42]
  },
  {
    id: 'auth-service',
    name: 'Authentication Service',
    category: 'API',
    status: 'healthy',
    region: 'us-east-1',
    uptimePct: 99.97,
    latencyMs: 85,
    errorRatePct: 0.08,
    requestsPerMin: 9200,
    lastDeployedAt: '3 hours ago',
    version: 'v1.42.0',
    description: 'OAuth2/OIDC user identity validation, session token rotation, and permission check service.',
    dependencies: ['postgres-primary', 'redis-cache'],
    sparkline: [80, 82, 89, 84, 88, 85, 83, 86, 84, 85]
  },
  {
    id: 'payment-worker',
    name: 'Payment Worker',
    category: 'Worker',
    status: 'warning',
    region: 'us-east-1',
    uptimePct: 99.85,
    latencyMs: 340,
    errorRatePct: 1.42,
    requestsPerMin: 3410,
    lastDeployedAt: '45 minutes ago',
    version: 'v3.0.2',
    description: 'Asynchronous Stripe/Adyen transaction orchestration, invoice processing, and ledger sync.',
    dependencies: ['postgres-primary', 'notification-service'],
    sparkline: [180, 210, 260, 310, 380, 360, 340, 355, 330, 340]
  },
  {
    id: 'postgres-primary',
    name: 'PostgreSQL Cluster',
    category: 'Database',
    status: 'healthy',
    region: 'us-east-1',
    uptimePct: 100.0,
    latencyMs: 14,
    errorRatePct: 0.00,
    requestsPerMin: 28900,
    lastDeployedAt: '4 days ago',
    version: 'pg-16.2',
    description: 'Primary transactional RDS Postgres cluster with multi-AZ replication & automated failover.',
    dependencies: [],
    sparkline: [12, 14, 15, 13, 14, 16, 14, 13, 15, 14]
  },
  {
    id: 'redis-cache',
    name: 'Redis Cache Cluster',
    category: 'Cache',
    status: 'healthy',
    region: 'us-east-1',
    uptimePct: 99.99,
    latencyMs: 3,
    errorRatePct: 0.01,
    requestsPerMin: 42100,
    lastDeployedAt: '8 days ago',
    version: 'redis-7.2',
    description: 'In-memory ElastiCache cluster handling session cache, API rate limits, and pub/sub queues.',
    dependencies: [],
    sparkline: [2, 3, 3, 4, 3, 2, 3, 4, 3, 3]
  },
  {
    id: 'notification-service',
    name: 'Notification Service',
    category: 'Messaging',
    status: 'healthy',
    region: 'us-east-1',
    uptimePct: 99.91,
    latencyMs: 110,
    errorRatePct: 0.15,
    requestsPerMin: 1820,
    lastDeployedAt: '1 day ago',
    version: 'v1.12.1',
    description: 'Transactional email, SMS webhook triggers, and mobile push notification delivery pipeline.',
    dependencies: ['redis-cache'],
    sparkline: [105, 112, 108, 115, 110, 118, 109, 111, 108, 110]
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'alert-1',
    severity: 'warning',
    serviceId: 'payment-worker',
    serviceName: 'Payment Worker',
    message: 'Elevated p95 latency detected (340ms vs threshold 200ms)',
    timestamp: '8 minutes ago',
    acknowledged: false,
    metricName: 'p95 Latency',
    threshold: '200 ms',
    currentValue: '340 ms'
  },
  {
    id: 'alert-2',
    severity: 'critical',
    serviceId: 'payment-worker',
    serviceName: 'Payment Worker',
    message: 'Error rate exceeded threshold (1.42% vs threshold 0.50%)',
    timestamp: '14 minutes ago',
    acknowledged: false,
    metricName: 'Error Rate',
    threshold: '0.50%',
    currentValue: '1.42%'
  },
  {
    id: 'alert-3',
    severity: 'warning',
    serviceId: 'postgres-primary',
    serviceName: 'PostgreSQL Cluster',
    message: 'Database connection pool nearing capacity (84% utilized)',
    timestamp: '22 minutes ago',
    acknowledged: false,
    metricName: 'Connection Pool',
    threshold: '80%',
    currentValue: '84%'
  }
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'inc-1042',
    title: 'Elevated Latency & Error Rate on Payment Worker',
    severity: 'high',
    status: 'investigating',
    affectedServiceId: 'payment-worker',
    affectedServiceName: 'Payment Worker',
    createdAt: '18 minutes ago',
    updatedAt: '3 minutes ago',
    acknowledged: true,
    commander: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
      email: 'alex.rivera@acme.internal'
    },
    description: 'Post-deployment v3.0.2 migration caused third-party payment gateway connection timeouts, resulting in retries and queue buildup.',
    impact: '1.4% of checkout transactions experiencing delays up to 4 seconds.',
    timeline: [
      {
        id: 't1',
        timestamp: '18m ago',
        message: 'Incident opened automatically following Latency P95 alert trigger (>300ms).',
        author: 'PulseWatch Bot',
        role: 'Automated Alerting',
        type: 'investigating'
      },
      {
        id: 't2',
        timestamp: '12m ago',
        message: 'Assigned Alex Rivera as Incident Commander. Initiated triage with Payments Infrastructure team.',
        author: 'Alex Rivera',
        role: 'Staff SRE',
        type: 'investigating'
      },
      {
        id: 't3',
        timestamp: '5m ago',
        message: 'Identified root cause: Connection pooling lock contention in v3.0.2 payment gateway adapter.',
        author: 'Sarah Chen',
        role: 'Backend Lead',
        type: 'identified'
      }
    ]
  },
  {
    id: 'inc-1041',
    title: 'Redis Cache Memory Pressure in ap-northeast-1',
    severity: 'medium',
    status: 'monitoring',
    affectedServiceId: 'redis-cache',
    affectedServiceName: 'Redis Cache Cluster',
    createdAt: '2 hours ago',
    updatedAt: '25 minutes ago',
    acknowledged: true,
    commander: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
      email: 'marcus.vance@acme.internal'
    },
    description: 'Unbounded key eviction policy during telemetry ingestion spike led to temporary cache miss increase.',
    impact: 'Cache hit ratio dropped from 99.4% to 92.1% for 15 minutes.',
    timeline: [
      {
        id: 't4',
        timestamp: '2h ago',
        message: 'Cache hit ratio drop detected. Scaled memory allocation by +25%.',
        author: 'Marcus Vance',
        role: 'Cloud Architect',
        type: 'investigating'
      },
      {
        id: 't5',
        timestamp: '25m ago',
        message: 'Eviction policy updated to volatile-lru. Memory usage stabilized at 62%. Monitoring recovery.',
        author: 'Marcus Vance',
        role: 'Cloud Architect',
        type: 'monitoring'
      }
    ]
  },
  {
    id: 'inc-1040',
    title: 'API Gateway SSL Certificate Renewal Glitch',
    severity: 'low',
    status: 'resolved',
    affectedServiceId: 'api-gateway',
    affectedServiceName: 'API Gateway',
    createdAt: '1 day ago',
    updatedAt: '22 hours ago',
    acknowledged: true,
    commander: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
      email: 'elena.rostova@acme.internal'
    },
    description: 'Let\'s Encrypt ACME challenge webhook failed due to DNS propagation delay on backup edge router.',
    impact: 'Zero customer downtime; backup certificate served seamlessly.',
    timeline: [
      {
        id: 't6',
        timestamp: '1d ago',
        message: 'Certificate auto-renewal failed on edge node 4.',
        author: 'Elena Rostova',
        role: 'DevOps Engineer',
        type: 'investigating'
      },
      {
        id: 't7',
        timestamp: '22h ago',
        message: 'DNS record validated and new wild-card certificate successfully issued.',
        author: 'Elena Rostova',
        role: 'DevOps Engineer',
        type: 'resolved'
      }
    ]
  }
];

export const REGIONAL_TRAFFIC: RegionalTraffic[] = [
  {
    regionCode: 'us-east-1',
    regionName: 'US East (N. Virginia)',
    location: 'Ashburn, VA',
    flag: '🇺🇸',
    requestRate: 7450,
    avgLatencyMs: 38,
    errorRatePct: 0.11,
    status: 'optimal'
  },
  {
    regionCode: 'eu-west-1',
    regionName: 'Europe West (Ireland)',
    location: 'Dublin, IE',
    flag: '🇮🇪',
    requestRate: 3120,
    avgLatencyMs: 72,
    errorRatePct: 0.08,
    status: 'optimal'
  },
  {
    regionCode: 'ap-northeast-1',
    regionName: 'Asia Pacific (Tokyo)',
    location: 'Tokyo, JP',
    flag: '🇯🇵',
    requestRate: 1480,
    avgLatencyMs: 142,
    errorRatePct: 0.19,
    status: 'optimal'
  },
  {
    regionCode: 'ap-south-1',
    regionName: 'India Central (Mumbai)',
    location: 'Mumbai, IN',
    flag: '🇮🇳',
    requestRate: 792,
    avgLatencyMs: 185,
    errorRatePct: 0.24,
    status: 'optimal'
  }
];

// Generator for 24 time points for performance charts
export function generatePerformanceHistory(pointsCount = 24): MetricPoint[] {
  const points: MetricPoint[] = [];
  const now = new Date();

  for (let i = pointsCount - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60 * 1000); // 5-minute intervals
    const hours = time.getHours().toString().padStart(2, '0');
    const mins = time.getMinutes().toString().padStart(2, '0');
    
    // Add realistic noise
    const baseLatency = 175 + Math.sin(i * 0.5) * 20 + (Math.random() * 15 - 7.5);
    const baseVolume = 12500 + Math.cos(i * 0.4) * 2000 + (Math.random() * 800 - 400);
    const baseError = Math.max(0.02, 0.12 + Math.sin(i * 0.8) * 0.05 + (Math.random() * 0.04 - 0.02));

    points.push({
      timestamp: time.toISOString(),
      timeLabel: `${hours}:${mins}`,
      responseTime: Math.round(baseLatency),
      requestVolume: Math.round(baseVolume),
      errorRate: parseFloat(baseError.toFixed(2)),
      cpuUsage: Math.round(42 + Math.sin(i * 0.3) * 15),
      memoryUsage: Math.round(68 + Math.cos(i * 0.2) * 5)
    });
  }

  return points;
}

// Analytics Heatmap mock data across 12 hours x 6 services
export function generateAnalyticsHeatmap(): AnalyticsHeatmapCell[] {
  const hours = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];
  const cells: AnalyticsHeatmapCell[] = [];

  INITIAL_SERVICES.forEach((service) => {
    hours.forEach((h) => {
      let lat = service.latencyMs + (Math.random() * 20 - 10);
      let status: 'healthy' | 'warning' | 'critical' = 'healthy';

      if (service.id === 'payment-worker' && (h === '18:00' || h === '20:00' || h === '22:00')) {
        lat += 180;
        status = 'warning';
      }

      cells.push({
        hour: h,
        serviceId: service.id,
        serviceName: service.name,
        latencyMs: Math.max(2, Math.round(lat)),
        status
      });
    });
  });

  return cells;
}
