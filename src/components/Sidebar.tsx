import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import logo from '@/assets/logo.svg';

const navItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-6v-6h-4v6H4a1 1 0 0 1-1-1v-9.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'Izinler',
    path: '/leave',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M21 5.5 12 13 3 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M5 4h14a2 2 0 0 1 2 2v12.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    label: 'Yoklama',
    path: '/stores',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4 16h16v4H4z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 8h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Gec Gelenler',
    path: '/dashboard?view=late',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 21a9 9 0 1 1 9-9 9 9 0 0 1-9 9Z" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isOpen = true, onClose }: SidebarProps) => {
  return (
    <aside
      className={clsx(
        'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white/90 backdrop-blur-xl shadow-2xl transition-transform duration-300 md:static md:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <img src={logo} alt="HYS" className="h-10 w-10 drop-shadow-[0_6px_15px_rgba(14,165,233,0.35)]" />
          <div>
            <p className="text-lg font-semibold leading-tight text-slate-900">HYS Personel</p>
            <p className="text-[11px] uppercase tracking-[0.35em] text-slate-400">Kontrol Paneli</p>
          </div>
        </div>
        <button
          aria-label="Kapat"
          onClick={onClose}
          className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 md:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-xl border px-4 py-3 font-medium transition',
                isActive
                  ? 'border-transparent bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30'
                  : 'border-transparent bg-white/60 text-slate-600 shadow-sm hover:border-slate-200 hover:bg-white hover:text-slate-900'
              )
            }
            onClick={onClose}
          >
            <span className="text-slate-400">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">
        &copy; {new Date().getFullYear()} HYS IK Analitik
      </div>
    </aside>
  );
};

export default Sidebar;
