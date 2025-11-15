import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import logo from '@/assets/logo.svg';

const navItems = [
  { label: 'Genel Bakış', path: '/dashboard' },
  { label: 'Şube Bazlı Rapor', path: '/stores' },
  { label: 'Personel Detay', path: '/personnel' },
  { label: 'İzin / Devamsızlık', path: '/leave' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isOpen = true, onClose }: SidebarProps) => {
  return (
    <aside
      className={clsx(
        'fixed md:static inset-y-0 left-0 w-64 bg-white/90 backdrop-blur-xl flex flex-col border-r border-slate-200 z-40 transition-transform duration-300 shadow-xl md:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      )}
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white/80">
        <div className="flex items-center gap-3">
          <img src={logo} alt="HYS" className="w-10 h-10 drop-shadow-[0_6px_15px_rgba(255,122,24,0.35)]" />
          <div>
            <p className="font-semibold text-slate-900 text-lg leading-tight">HYS Personel</p>
            <p className="text-[11px] uppercase tracking-[0.35em] text-slate-400">Dashboard</p>
          </div>
        </div>
        <button
          aria-label="Kapat"
          onClick={onClose}
          className="md:hidden text-slate-400 hover:text-slate-600"
        >
          ✕
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'block px-4 py-3 rounded-xl font-medium transition border border-transparent hover:border-slate-200 shadow-sm',
                isActive
                  ? 'bg-gradient-to-r from-brand-accent/80 to-brand-accent text-white border border-brand-accent/70'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              )
            }
            onClick={onClose}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-6 py-4 border-t border-slate-100 text-xs text-slate-400 bg-gradient-to-r from-white via-slate-50 to-white">
        © {new Date().getFullYear()} HYS İK Analitiği
      </div>
    </aside>
  );
};

export default Sidebar;
