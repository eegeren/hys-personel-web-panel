import { useState } from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-dark text-white flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="md:hidden sticky top-0 z-30 bg-brand-dark/90 border-b border-white/5 backdrop-blur">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              className="p-2 rounded-lg bg-brand-card text-white"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              ☰
            </button>
            <p className="text-sm text-white/70">HYS Personel</p>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 space-y-6 bg-brand-dark">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
