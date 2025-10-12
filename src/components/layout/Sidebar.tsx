import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { adminNavItems } from '../../constants/navigation';
import icArrow from '../../assets/icons/common/arrowcollapse.svg'

import { ReactSVG } from 'react-svg';

type SidebarProps = {
  isMobileOpen: boolean;
  onClose: () => void;
};

// --- Props for SidebarContent updated ---
type SidebarContentProps = {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
};

const basePanelClasses =
  'flex h-full flex-col border-r border-slate-200 bg-white/95 backdrop-blur transition-all duration-300 ease-in-out';

// --- SidebarContent now accepts props to handle collapse state ---
function SidebarContent({ isCollapsed, onToggleCollapse }: SidebarContentProps) {
  return (
    <>
      <div className={`flex items-center ${!isCollapsed ? 'justify-between':'justify-center'} border-b border-slate-200`}>
        {/* Header text is hidden when collapsed */}
        {!isCollapsed && (
          <div className="px-6 py-3">
            <div className="text-lg font-semibold text-primary-700">Lawyer Admin</div>
            <p className="mt-1 text-sm text-slate-500">
              Manage legal matters, client relationships, and daily operations.
            </p>
          </div>
        )}
        {/* Collapse/Expand button */}
        <button
          onClick={onToggleCollapse}
          className='p-4 text-gray-700 transition-transform duration-300 ease-in-out hover:text-primary-600'
          style={{ transform: isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ReactSVG src={icArrow} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {adminNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'block rounded-lg px-4 py-3 text-sm font-medium transition',
                isActive
                  ? 'bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-primary-600'
              ].join(' ')
            }
          >
            <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
              <ReactSVG src={item.icon} />
              {/* Label and description are hidden when collapsed */}
              {!isCollapsed && (
                <div className='flex flex-col'>
                  <span className="">{item.label}</span>
                  {item.description ? (
                    <span className="mt-1 block text-xs font-normal text-slate-500">
                      {item.description}
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Footer is hidden when collapsed */}
      {!isCollapsed && (
        <div className="px-6 py-6 text-xs text-slate-400">
          © {new Date().getFullYear()} LegalTech Studio
        </div>
      )}
    </>
  );
}

export function Sidebar({ isMobileOpen, onClose }: SidebarProps) {
  // --- State for desktop sidebar collapse/expand ---
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(prev => !prev);
  };

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      {/* Width is now dynamic based on isCollapsed state */}
      <aside className={`hidden md:flex md:shrink-0 transition-all duration-300 ease-in-out ${isCollapsed ? 'md:w-20' : 'md:w-72'}`}>
        <div className={`${basePanelClasses} w-full`}>
          <SidebarContent isCollapsed={isCollapsed} onToggleCollapse={toggleCollapse} />
        </div>
      </aside>

      {/* --- MOBILE SIDEBAR (No changes here) --- */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 transition-opacity duration-200 ease-out md:hidden ${isMobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 md:hidden transition-transform duration-300 ease-in-out ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className={`w-72 ${basePanelClasses} h-full shadow-xl`}>
          <div className="flex items-center justify-between px-6 pb-4 pt-8">
            <div>
              <div className="text-lg font-semibold text-primary-700">Lawyer Admin</div>
              <p className="mt-1 text-sm text-slate-500">
                Manage legal matters, client relationships, and daily operations.
              </p>
            </div>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2"
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <nav className="space-y-1 px-3 pb-6">
              {adminNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'block rounded-lg px-4 py-3 text-sm font-medium transition',
                      isActive
                        ? 'bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-200'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-primary-600'
                    ].join(' ')
                  }
                >
                  <div className='flex items-center gap-2'><ReactSVG src={item.icon} /> <span className="">{item.label}</span></div>
                  {item.description ? (
                    <span className="mt-1 block text-xs font-normal text-slate-500">
                      {item.description}
                    </span>
                  ) : null}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="px-6 py-6 text-xs text-slate-400">
            © {new Date().getFullYear()} LegalTech Studio
          </div>
        </div>
      </aside>
    </>
  );
}