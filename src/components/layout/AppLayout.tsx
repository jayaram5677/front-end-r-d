import React, { useState, ReactNode } from 'react';
import { Sidebar, PageView } from './Sidebar';
import { Header } from './Header';
import { SearchModal } from './SearchModal';
import { ServiceDetailDrawer } from '../services/ServiceDetailDrawer';
import { IncidentDetailPanel } from '../incidents/IncidentDetailPanel';
import { useData } from '../../context/DataContext';

interface AppLayoutProps {
  activePage: PageView;
  onSelectPage: (page: PageView) => void;
  children: ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  activePage,
  onSelectPage,
  children,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const {
    alerts,
    isSearchOpen,
    setIsSearchOpen,
    selectedService,
    setSelectedService,
    selectedIncident,
    setSelectedIncident,
  } = useData();

  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length;

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        activePage={activePage}
        onSelectPage={onSelectPage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        unacknowledgedAlertsCount={unacknowledgedCount}
      />

      {/* Main Content Area Wrapper */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'pl-16' : 'pl-0 md:pl-64'
        }`}
      >
        <Header onOpenSearch={() => setIsSearchOpen(true)} />

        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto space-y-6">
          {children}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectService={(svc) => {
          setSelectedService(svc);
          onSelectPage('services');
        }}
        onSelectIncident={(inc) => {
          setSelectedIncident(inc);
          onSelectPage('incidents');
        }}
      />

      {selectedService && (
        <ServiceDetailDrawer
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      {selectedIncident && (
        <IncidentDetailPanel
          incident={selectedIncident}
          onClose={() => setSelectedIncident(null)}
        />
      )}
    </div>
  );
};
