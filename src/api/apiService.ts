

export async function fetchOverview() {
  const res = await fetch('/api/overview');
  if (!res.ok) throw new Error('Failed to fetch overview metrics');
  return res.json();
}

export async function acknowledgeAlertApi(alertId: string) {
  const res = await fetch(`/api/alerts/${alertId}/ack`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to acknowledge alert');
  return res.json();
}

export async function acknowledgeAllAlertsApi() {
  const res = await fetch('/api/alerts/ack-all', { method: 'POST' });
  if (!res.ok) throw new Error('Failed to acknowledge all alerts');
  return res.json();
}

export async function restartServiceApi(serviceId: string) {
  const res = await fetch(`/api/services/${serviceId}/restart`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to restart service');
  return res.json();
}

export async function createIncidentApi(data: { title: string; severity: string; serviceId: string; description: string }) {
  const res = await fetch('/api/incidents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create incident');
  return res.json();
}

export async function addIncidentUpdateApi(incidentId: string, message: string) {
  const res = await fetch(`/api/incidents/${incidentId}/updates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error('Failed to post incident update');
  return res.json();
}

export async function triggerSpikeApi() {
  const res = await fetch('/api/simulation/spike', { method: 'POST' });
  if (!res.ok) throw new Error('Failed to trigger simulation spike');
  return res.json();
}

export function subscribeToTelemetryStream(onMessage: (data: any) => void) {
  const eventSource = new EventSource('/api/metrics/stream');

  eventSource.onmessage = (event) => {
    try {
      const payload = JSON.parse(event.data);
      onMessage(payload);
    } catch (err) {
      console.error('Failed to parse SSE payload:', err);
    }
  };

  eventSource.onerror = (err) => {
    console.warn('SSE stream disconnected, retrying...', err);
  };

  return () => {
    eventSource.close();
  };
}
