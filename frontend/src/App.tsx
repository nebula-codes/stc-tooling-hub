import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './components/layout';
import {
  Dashboard,
  CommoditiesPage,
  LocationsPage,
  VehiclesPage,
  MiningPage,
  WebhooksPage,
  NotificationsPage,
  SettingsPage,
  NotFoundPage,
} from './pages';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="commodities" element={<CommoditiesPage />} />
            <Route path="locations" element={<LocationsPage />} />
            <Route path="vehicles" element={<VehiclesPage />} />
            <Route path="mining" element={<MiningPage />} />
            <Route path="webhooks" element={<WebhooksPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
