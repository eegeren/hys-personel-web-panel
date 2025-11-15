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
        'fixed md:static inset-y-0 left-0 w-64 bg-brand-card/90 backdrop-blur flex flex-col border-r border-white/5 z-40 transition-transform duration-300 md:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      )}
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <img src={logo} alt="HYS" className="w-10 h-10" />
          <p className="font-semibold text-white text-lg">HYS Personel</p>
        </div>
        <button
          aria-label="Kapat"
          onClick={onClose}
          className="md:hidden text-white/60 hover:text-white"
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
                'block px-4 py-3 rounded-xl font-medium transition',
                isActive
                  ? 'bg-brand-accent/20 text-white border border-brand-accent/30'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              )
            }
            onClick={onClose}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-6 py-4 border-t border-white/5 text-xs text-white/40">
        © {new Date().getFullYear()} HYS İK Analitiği
      </div>
    </aside>
  );
};

export default Sidebar;
