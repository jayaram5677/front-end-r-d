import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Service, Alert, Incident, RegionalTraffic, MetricPoint, TimeRange } from '../types';
import { INITIAL_SERVICES, INITIAL_ALERTS, INITIAL_INCIDENTS, REGIONAL_TRAFFIC, generatePerformanceHistory } from '../data/mockData';
import {
  fetchOverview,
  acknowledgeAlertApi,
  acknowledgeAllAlertsApi,
  restartServiceApi,
  createIncidentApi,
  addIncidentUpdateApi,
  triggerSpikeApi,
  subscribeToTelemetryStream
} from '../api/apiService';

interface DataContextType {
  services: Service[];
  alerts: Alert[];
  incidents: Incident[];
  regionalTraffic: RegionalTraffic[];
  performanceData: MetricPoint[];
  timeRange: TimeRange;
  isLive: boolean;
  searchQuery: string;
  selectedService: Service | null;
  selectedIncident: Incident | null;
  isSearchOpen: boolean;
  isCreateIncidentOpen: boolean;
  isBackendConnected: boolean;
  seriesVisibility: {
    responseTime: boolean;
    requestVolume: boolean;
    errorRate: boolean;
  };
  setTimeRange: (range: TimeRange) => void;
  setIsLive: (live: boolean) => void;
  toggleLive: () => void;
  setSearchQuery: (query: string) => void;
  setSelectedService: (service: Service | null) => void;
  setSelectedIncident: (incident: Incident | null) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsCreateIncidentOpen: (open: boolean) => void;
  acknowledgeAlert: (alertId: string) => void;
  acknowledgeAllAlerts: () => void;
  toggleSeries: (key: 'responseTime' | 'requestVolume' | 'errorRate') => void;
  simulateSpike: () => void;
  addIncidentUpdate: (incidentId: string, message: string) => void;
  createNewIncident: (title: string, severity: Incident['severity'], serviceId: string, description: string) => void;
  restartService: (serviceId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [regionalTraffic, setRegionalTraffic] = useState<RegionalTraffic[]>(REGIONAL_TRAFFIC);
  const [performanceData, setPerformanceData] = useState<MetricPoint[]>(() => generatePerformanceHistory(24));

  const [timeRange, setTimeRangeState] = useState<TimeRange>('1h');
  const [isLive, setIsLive] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCreateIncidentOpen, setIsCreateIncidentOpen] = useState<boolean>(false);

  const [seriesVisibility, setSeriesVisibility] = useState({
    responseTime: true,
    requestVolume: true,
    errorRate: false
  });

  const setTimeRange = (range: TimeRange) => {
    setTimeRangeState(range);
    if (range !== '1h') {
      setIsLive(false);
    }
  };

  const toggleLive = () => {
    setIsLive((prev) => !prev);
  };

  const toggleSeries = (key: 'responseTime' | 'requestVolume' | 'errorRate') => {
    setSeriesVisibility((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Initial fetch & SSE Subscription
  useEffect(() => {
    fetchOverview()
      .then((data) => {
        setIsBackendConnected(true);
        if (data.services) setServices(data.services);
        if (data.alerts) setAlerts(data.alerts);
        if (data.regionalTraffic) setRegionalTraffic(data.regionalTraffic);
        if (data.performanceData) setPerformanceData(data.performanceData);
      })
      .catch(() => {
        setIsBackendConnected(false);
      });

    const unsubscribe = subscribeToTelemetryStream((payload) => {
      setIsBackendConnected(true);
      if (payload.type === 'INIT') {
        if (payload.services) setServices(payload.services);
        if (payload.alerts) setAlerts(payload.alerts);
        if (payload.incidents) setIncidents(payload.incidents);
        if (payload.performanceData) setPerformanceData(payload.performanceData);
      } else if (payload.type === 'TICK' && isLive) {
        if (payload.performanceData) setPerformanceData(payload.performanceData);
        if (payload.services) setServices(payload.services);
        if (payload.regionalTraffic) setRegionalTraffic(payload.regionalTraffic);
      } else if (payload.type === 'SPIKE') {
        if (payload.services) setServices(payload.services);
        if (payload.alerts) setAlerts(payload.alerts);
        if (payload.performanceData) setPerformanceData(payload.performanceData);
      } else if (payload.type === 'UPDATE_ALERTS') {
        if (payload.alerts) setAlerts(payload.alerts);
      } else if (payload.type === 'UPDATE_INCIDENTS') {
        if (payload.incidents) setIncidents(payload.incidents);
      } else if (payload.type === 'UPDATE_SERVICE') {
        if (payload.services) setServices(payload.services);
      }
    });

    return () => unsubscribe();
  }, [isLive]);

  const acknowledgeAlert = async (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === alertId ? { ...alert, acknowledged: true } : alert))
    );
    try {
      await acknowledgeAlertApi(alertId);
    } catch (e) {
      // client optimistic update maintained
    }
  };

  const acknowledgeAllAlerts = async () => {
    setAlerts((prev) => prev.map((alert) => ({ ...alert, acknowledged: true })));
    try {
      await acknowledgeAllAlertsApi();
    } catch (e) {}
  };

  const simulateSpike = async () => {
    try {
      await triggerSpikeApi();
    } catch (e) {
      // Fallback local simulation if backend offline
      setServices((prev) =>
        prev.map((svc) => (svc.id === 'api-gateway' ? { ...svc, latencyMs: 480, status: 'warning' } : svc))
      );
    }
  };

  const addIncidentUpdate = async (incidentId: string, message: string) => {
    try {
      const updatedInc = await addIncidentUpdateApi(incidentId, message);
      if (selectedIncident?.id === incidentId) {
        setSelectedIncident(updatedInc);
      }
    } catch (e) {
      const newUpdate = {
        id: `update-${Date.now()}`,
        timestamp: 'Just now',
        message,
        author: 'You (Engineer)',
        role: 'Staff Engineer',
        type: 'update' as const
      };
      setIncidents((prev) =>
        prev.map((inc) => (inc.id === incidentId ? { ...inc, timeline: [newUpdate, ...inc.timeline] } : inc))
      );
    }
  };

  const createNewIncident = async (title: string, severity: Incident['severity'], serviceId: string, description: string) => {
    try {
      await createIncidentApi({ title, severity, serviceId, description });
    } catch (e) {
      const targetService = services.find((s) => s.id === serviceId);
      const newInc: Incident = {
        id: `inc-${Math.floor(1000 + Math.random() * 9000)}`,
        title,
        severity,
        status: 'investigating',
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
            type: 'investigating'
          }
        ]
      };
      setIncidents((prev) => [newInc, ...prev]);
    }
  };

  const restartService = async (serviceId: string) => {
    try {
      await restartServiceApi(serviceId);
    } catch (e) {
      setServices((prev) =>
        prev.map((svc) => (svc.id === serviceId ? { ...svc, status: 'healthy', latencyMs: 45 } : svc))
      );
    }
  };

  return (
    <DataContext.Provider
      value={{
        services,
        alerts,
        incidents,
        regionalTraffic,
        performanceData,
        timeRange,
        isLive,
        searchQuery,
        selectedService,
        selectedIncident,
        isSearchOpen,
        isCreateIncidentOpen,
        isBackendConnected,
        seriesVisibility,
        setTimeRange,
        setIsLive,
        toggleLive,
        setSearchQuery,
        setSelectedService,
        setSelectedIncident,
        setIsSearchOpen,
        setIsCreateIncidentOpen,
        acknowledgeAlert,
        acknowledgeAllAlerts,
        toggleSeries,
        simulateSpike,
        addIncidentUpdate,
        createNewIncident,
        restartService
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
