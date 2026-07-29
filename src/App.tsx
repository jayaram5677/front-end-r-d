import { useState } from 'react';
import { DataProvider } from './context/DataContext';
import { AppLayout } from './components/layout/AppLayout';
import { PageView } from './components/layout/Sidebar';
import { OverviewPage } from './pages/OverviewPage';
import { ServicesPage } from './pages/ServicesPage';
import { IncidentsPage } from './pages/IncidentsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

export function AppContent() {
  const [activePage, setActivePage] = useState<PageView>('overview');

  const renderPage = () => {
    switch (activePage) {
      case 'overview':
        return <OverviewPage />;
      case 'services':
        return <ServicesPage />;
      case 'incidents':
        return <IncidentsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <AppLayout activePage={activePage} onSelectPage={setActivePage}>
      {renderPage()}
    </AppLayout>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
