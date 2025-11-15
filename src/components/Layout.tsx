import { useState } from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-slate-900 flex overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/70 blur-[160px]" />
        <div className="absolute top-1/3 -left-10 w-96 h-96 bg-sky-200/60 blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-orange-100/70 blur-[180px]" />
      </div>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen relative z-10">
        <header className="md:hidden sticky top-0 z-30 bg-white/80 border-b border-slate-200 backdrop-blur-xl">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              className="p-2 rounded-xl bg-slate-900 text-white border border-slate-800 shadow shadow-slate-900/30"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              ☰
            </button>
            <p className="text-sm text-slate-600 font-semibold">HYS Personel</p>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
