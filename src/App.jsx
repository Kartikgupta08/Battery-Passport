import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import CustomerPortalLayout from './components/CustomerPortalLayout';
import CustomerDashboardPage from './pages/customer/CustomerDashboardPage';
import CustomerIdentityPage from './pages/customer/CustomerIdentityPage';
import CustomerWarrantyPage from './pages/customer/CustomerWarrantyPage';
import CustomerHealthPage from './pages/customer/CustomerHealthPage';
import CustomerServicePage from './pages/customer/CustomerServicePage';
import CustomerSupportPage from './pages/customer/CustomerSupportPage';
import CustomerVerificationPage from './pages/customer/CustomerVerificationPage';
import CustomerSustainabilityPage from './pages/customer/CustomerSustainabilityPage';
import CustomerHistoryPage from './pages/customer/CustomerHistoryPage';
import CustomerUsagePage from './pages/customer/CustomerUsagePage';
import CustomerOwnershipPage from './pages/customer/CustomerOwnershipPage';
import CustomerSettingsPage from './pages/customer/CustomerSettingsPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/customer" replace />} />
        <Route path="/customer" element={<CustomerPortalLayout />}>
          <Route index element={<CustomerDashboardPage />} />
          <Route path="passport" element={<CustomerIdentityPage />} />
          <Route path="warranty" element={<CustomerWarrantyPage />} />
          <Route path="health" element={<CustomerHealthPage />} />
          <Route path="service" element={<CustomerServicePage />} />
          <Route path="history" element={<CustomerHistoryPage />} />
          <Route path="usage" element={<CustomerUsagePage />} />
          <Route path="verification" element={<CustomerVerificationPage />} />
          <Route path="sustainability" element={<CustomerSustainabilityPage />} />
          <Route path="ownership" element={<CustomerOwnershipPage />} />
          <Route path="support" element={<CustomerSupportPage />} />
          <Route path="settings" element={<CustomerSettingsPage />} />
          <Route path="battery/:batteryId" element={<CustomerDashboardPage />} />
        </Route>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
