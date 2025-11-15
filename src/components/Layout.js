import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import Sidebar from './Sidebar';
const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (_jsxs("div", { className: "min-h-screen bg-brand-dark text-white flex", children: [_jsx(Sidebar, { isOpen: sidebarOpen, onClose: () => setSidebarOpen(false) }), _jsxs("div", { className: "flex-1 md:ml-64 flex flex-col min-h-screen", children: [_jsx("header", { className: "md:hidden sticky top-0 z-30 bg-brand-dark/90 border-b border-white/5 backdrop-blur", children: _jsxs("div", { className: "flex items-center justify-between px-4 py-3", children: [_jsx("button", { className: "p-2 rounded-lg bg-brand-card text-white", onClick: () => setSidebarOpen((prev) => !prev), children: "\u2630" }), _jsx("p", { className: "text-sm text-white/70", children: "HYS Personel" })] }) }), _jsx("main", { className: "flex-1 p-4 md:p-8 space-y-6 bg-brand-dark", children: children })] })] }));
};
export default Layout;
