import { Response } from 'express';
import { dataStore } from '../store/dataStore.js';
import { MetricPoint, Alert } from '../types/index.js';

class TelemetryEngine {
  private clients: Set<Response> = new Set();
  private intervalId: NodeJS.Timeout | null = null;

  constructor() {
    this.startEngine();
  }

  public addClient(res: Response) {
    this.clients.add(res);

    // Send initial snapshot immediately to newly connected SSE client
    const initialPayload = {
      type: 'INIT',
      performanceData: dataStore.performanceData,
      services: dataStore.services,
      alerts: dataStore.alerts,
      incidents: dataStore.incidents,
      regionalTraffic: dataStore.regionalTraffic
    };

    res.write(`data: ${JSON.stringify(initialPayload)}\n\n`);
  }

  public removeClient(res: Response) {
    this.clients.delete(res);
  }

  public broadcast(event: string, payload: any) {
    const data = `data: ${JSON.stringify({ type: event, ...payload })}\n\n`;
    this.clients.forEach((client) => {
      try {
        client.write(data);
      } catch (err) {
        this.removeClient(client);
      }
    });
  }

  public triggerLoadSpike() {
    // 1. Mutate API Gateway service state on backend
    dataStore.services = dataStore.services.map((svc) => {
      if (svc.id === 'api-gateway') {
        return {
          ...svc,
          latencyMs: 480,
          status: 'warning',
          errorRatePct: 2.1,
          sparkline: [...svc.sparkline.slice(1), 480]
        };
      }
      return svc;
    });

    // 2. Inject alert into backend store
    const spikeAlert: Alert = {
      id: `alert-spike-${Date.now()}`,
      severity: 'critical',
      serviceId: 'api-gateway',
      serviceName: 'API Gateway',
      message: 'Sudden load spike: p95 latency jumped to 480ms (Threshold: 150ms)',
      timestamp: 'Just now',
      acknowledged: false,
      metricName: 'p95 Latency',
      threshold: '150 ms',
      currentValue: '480 ms'
    };

    dataStore.alerts.unshift(spikeAlert);

    // 3. Mutate performance data
    const last = dataStore.performanceData[dataStore.performanceData.length - 1];
    const now = new Date();
    const timeLabel = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

    const spikePoint: MetricPoint = {
      timestamp: now.toISOString(),
      timeLabel,
      responseTime: 480,
      requestVolume: (last?.requestVolume || 12000) + 4500,
      errorRate: 2.1,
      cpuUsage: 94,
      memoryUsage: 82
    };

    dataStore.performanceData = [...dataStore.performanceData.slice(1), spikePoint];

    // 4. Broadcast live update to all SSE connected browsers
    this.broadcast('SPIKE', {
      services: dataStore.services,
      alerts: dataStore.alerts,
      performanceData: dataStore.performanceData
    });
  }

  private startEngine() {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      if (!dataStore.isLive) return;

      // 1. Generate live metric tick
      const last = dataStore.performanceData[dataStore.performanceData.length - 1];
      const now = new Date();
      const timeLabel = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      const jitter = Math.random() * 10 - 5;
      const newResponseTime = Math.max(120, Math.min(450, Math.round((last?.responseTime || 180) + jitter)));
      const newVolume = Math.max(8000, Math.min(22000, Math.round((last?.requestVolume || 12800) + (Math.random() * 400 - 200))));
      const newErrorRate = parseFloat(Math.max(0.01, Math.min(2.5, (last?.errorRate || 0.12) + (Math.random() * 0.04 - 0.02))).toFixed(2));

      const newPoint: MetricPoint = {
        timestamp: now.toISOString(),
        timeLabel,
        responseTime: newResponseTime,
        requestVolume: newVolume,
        errorRate: newErrorRate,
        cpuUsage: Math.min(98, Math.max(20, Math.round(45 + Math.random() * 10))),
        memoryUsage: Math.min(95, Math.max(30, Math.round(65 + Math.random() * 4)))
      };

      dataStore.performanceData = [...dataStore.performanceData.slice(1), newPoint];

      // 2. Micro update service latency
      dataStore.services = dataStore.services.map((svc) => {
        if (svc.status === 'warning') return svc;
        const deltaLat = Math.round(Math.random() * 4 - 2);
        const nextLat = Math.max(2, svc.latencyMs + deltaLat);
        return {
          ...svc,
          latencyMs: nextLat,
          sparkline: [...svc.sparkline.slice(1), nextLat]
        };
      });

      // 3. Micro update regional traffic
      dataStore.regionalTraffic = dataStore.regionalTraffic.map((reg) => {
        const delta = Math.round(Math.random() * 20 - 10);
        return {
          ...reg,
          requestRate: Math.max(100, reg.requestRate + delta)
        };
      });

      // Broadcast telemetry update via SSE
      this.broadcast('TICK', {
        performanceData: dataStore.performanceData,
        services: dataStore.services,
        regionalTraffic: dataStore.regionalTraffic
      });
    }, 2000);
  }
}

export const telemetryEngine = new TelemetryEngine();
