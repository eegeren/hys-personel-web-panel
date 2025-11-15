import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Sidebari kapat"
        />
      )}
      <div className="flex flex-1 flex-col md:ml-64">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 px-4 py-6 md:px-10 md:py-10">
          <div className="mx-auto max-w-7xl space-y-8">{children}</div>
        </main>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-sky-300 blur-[180px]" />
        <div className="absolute bottom-10 left-0 h-72 w-72 rounded-full bg-rose-200 blur-[160px]" />
      </div>
    </div>
  );
};

export default Layout;
