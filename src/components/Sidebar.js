import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import logo from '@/assets/logo.svg';
const navItems = [
    { label: 'Genel Bakış', path: '/dashboard' },
    { label: 'Şube Bazlı Rapor', path: '/stores' },
    { label: 'Personel Detay', path: '/personnel' },
    { label: 'İzin / Devamsızlık', path: '/leave' },
];
const Sidebar = ({ isOpen = true, onClose }) => {
    return (_jsxs("aside", { className: clsx('fixed md:static inset-y-0 left-0 w-64 bg-brand-card/90 backdrop-blur flex flex-col border-r border-white/5 z-40 transition-transform duration-300 md:translate-x-0', isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'), children: [_jsxs("div", { className: "flex items-center justify-between px-6 py-5 border-b border-white/5", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: logo, alt: "HYS", className: "w-10 h-10" }), _jsx("p", { className: "font-semibold text-white text-lg", children: "HYS Personel" })] }), _jsx("button", { "aria-label": "Kapat", onClick: onClose, className: "md:hidden text-white/60 hover:text-white", children: "\u2715" })] }), _jsx("nav", { className: "flex-1 overflow-y-auto py-6 px-4 space-y-2", children: navItems.map((item) => (_jsx(NavLink, { to: item.path, className: ({ isActive }) => clsx('block px-4 py-3 rounded-xl font-medium transition', isActive
                        ? 'bg-brand-accent/20 text-white border border-brand-accent/30'
                        : 'text-white/60 hover:bg-white/5 hover:text-white'), onClick: onClose, children: item.label }, item.path))) }), _jsxs("div", { className: "px-6 py-4 border-t border-white/5 text-xs text-white/40", children: ["\u00A9 ", new Date().getFullYear(), " HYS \u0130K Analiti\u011Fi"] })] }));
};
export default Sidebar;
