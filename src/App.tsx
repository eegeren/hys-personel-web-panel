import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import DashboardPage from '@/pages/Dashboard';
import StoreReportPage from '@/pages/StoreReport';
import PersonnelDetailPage from '@/pages/PersonnelDetail';
import LeavePage from '@/pages/LeavePage';

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/stores" element={<StoreReportPage />} />
        <Route path="/personnel" element={<PersonnelDetailPage />} />
        <Route path="/leave" element={<LeavePage />} />
      </Routes>
    </Layout>
  );
};

export default App;
