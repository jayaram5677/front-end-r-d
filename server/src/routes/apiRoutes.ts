import { Router, Request, Response } from 'express';
import { dataStore } from '../store/dataStore.js';
import { telemetryEngine } from '../services/telemetryEngine.js';

const router = Router();

// SSE Streaming Endpoint
router.get('/metrics/stream', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  telemetryEngine.addClient(res);

  req.on('close', () => {
    telemetryEngine.removeClient(res);
  });
});

// GET /api/overview
router.get('/overview', (_req: Request, res: Response) => {
  res.json({
    performanceData: dataStore.performanceData,
    services: dataStore.services,
    alerts: dataStore.alerts,
    regionalTraffic: dataStore.regionalTraffic
  });
});

// GET /api/services
router.get('/services', (_req: Request, res: Response) => {
  res.json(dataStore.services);
});

// POST /api/services/:id/restart
router.post('/services/:id/restart', (req: Request, res: Response) => {
  const { id } = req.params;
  const service = dataStore.services.find((s) => s.id === id);
  if (!service) {
    return res.status(404).json({ error: 'Service not found' });
  }

  service.status = 'healthy';
  service.latencyMs = service.category === 'Database' ? 14 : service.category === 'Cache' ? 3 : 45;
  service.errorRatePct = 0.02;
  service.lastDeployedAt = 'Just now';
  service.version = `${service.version}-patch`;

  telemetryEngine.broadcast('UPDATE_SERVICE', { service, services: dataStore.services });
  res.json({ message: 'Service restarted successfully', service });
});

// GET /api/incidents
router.get('/incidents', (_req: Request, res: Response) => {
  res.json(dataStore.incidents);
});

// POST /api/incidents
router.post('/incidents', (req: Request, res: Response) => {
  const { title, severity, serviceId, description } = req.body;
  const targetService = dataStore.services.find((s) => s.id === serviceId);

  const newInc = {
    id: `inc-${Math.floor(1000 + Math.random() * 9000)}`,
    title,
    severity: severity || 'high',
    status: 'investigating' as const,
    affectedServiceId: serviceId,
    affectedServiceName: targetService?.name || 'Multiple Services',
    createdAt: 'Just now',
    updatedAt: 'Just now',
    acknowledged: true,
    commander: {
      name: 'You (Engineer)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
      email: 'engineer@acme.internal'
    },
    description,
    impact: 'Service degradation monitored.',
    timeline: [
      {
        id: `t-${Date.now()}`,
        timestamp: 'Just now',
        message: `Incident declared: ${title}`,
        author: 'You (Engineer)',
        role: 'Incident Commander',
        type: 'investigating' as const
      }
    ]
  };

  dataStore.incidents.unshift(newInc);
  telemetryEngine.broadcast('UPDATE_INCIDENTS', { incidents: dataStore.incidents });
  res.status(201).json(newInc);
});

// POST /api/incidents/:id/updates
router.post('/incidents/:id/updates', (req: Request, res: Response) => {
  const { id } = req.params;
  const { message } = req.body;

  const incident = dataStore.incidents.find((inc) => inc.id === id);
  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  const newUpdate = {
    id: `update-${Date.now()}`,
    timestamp: 'Just now',
    message,
    author: 'You (Engineer)',
    role: 'Staff Engineer',
    type: 'update' as const
  };

  incident.updatedAt = 'Just now';
  incident.timeline.unshift(newUpdate);

  telemetryEngine.broadcast('UPDATE_INCIDENTS', { incidents: dataStore.incidents });
  res.json(incident);
});

// GET /api/alerts
router.get('/alerts', (_req: Request, res: Response) => {
  res.json(dataStore.alerts);
});

// POST /api/alerts/:id/ack
router.post('/alerts/:id/ack', (req: Request, res: Response) => {
  const { id } = req.params;
  dataStore.alerts = dataStore.alerts.map((a) => (a.id === id ? { ...a, acknowledged: true } : a));
  telemetryEngine.broadcast('UPDATE_ALERTS', { alerts: dataStore.alerts });
  res.json({ message: 'Alert acknowledged' });
});

// POST /api/alerts/ack-all
router.post('/alerts/ack-all', (_req: Request, res: Response) => {
  dataStore.alerts = dataStore.alerts.map((a) => ({ ...a, acknowledged: true }));
  telemetryEngine.broadcast('UPDATE_ALERTS', { alerts: dataStore.alerts });
  res.json({ message: 'All alerts acknowledged' });
});

// POST /api/simulation/spike
router.post('/simulation/spike', (_req: Request, res: Response) => {
  telemetryEngine.triggerLoadSpike();
  res.json({ message: 'Load spike triggered successfully' });
});

export default router;
