import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import DashboardPage from '@/pages/Dashboard';
import StoreReportPage from '@/pages/StoreReport';
import PersonnelDetailPage from '@/pages/PersonnelDetail';
import LeavePage from '@/pages/LeavePage';
const App = () => {
    return (_jsx(Layout, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Navigate, { to: "/dashboard", replace: true }) }), _jsx(Route, { path: "/dashboard", element: _jsx(DashboardPage, {}) }), _jsx(Route, { path: "/stores", element: _jsx(StoreReportPage, {}) }), _jsx(Route, { path: "/personnel", element: _jsx(PersonnelDetailPage, {}) }), _jsx(Route, { path: "/leave", element: _jsx(LeavePage, {}) })] }) }));
};
export default App;
