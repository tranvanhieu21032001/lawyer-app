import { Outlet } from 'react-router-dom';
import { type ReactNode, useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

type AdminLayoutProps = {
  children?: ReactNode;
};

export function AdminLayout({ children }: AdminLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleToggleSidebar = () => {
    setIsMobileSidebarOpen((prev) => !prev);
  };

  const handleCloseSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar isMobileOpen={isMobileSidebarOpen} onClose={handleCloseSidebar} />
      <div className="flex flex-1 flex-col">
        <TopBar onToggleSidebar={handleToggleSidebar} />
        <main className="flex-1 overflow-y-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl">
            {children ?? <Outlet />}
          </div>
        </main>
      </div>
    </div>
  );
}
