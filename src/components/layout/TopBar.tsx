import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectCurrentUser } from '../../features/auth/authSelectors';
import { logout } from '../../features/auth/authSlice';

type TopBarProps = {
  onToggleSidebar: () => void;
};

export function TopBar({ onToggleSidebar }: TopBarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const pageTitle = useMemo(() => {
    if (location.pathname === '/') return 'Dashboard';
    const [, rootSegment] = location.pathname.split('/');
    if (!rootSegment) return 'Dashboard';
    return rootSegment
      .split('-')
      .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
      .join(' ');
  }, [location.pathname]);

  useEffect(() => {
    const handleClickAway = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickAway);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickAway);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleEditProfile = useCallback(() => {
    setIsMenuOpen(false);
    navigate('/settings?section=profile');
  }, [navigate]);

  const handleChangePassword = useCallback(() => {
    setIsMenuOpen(false);
    navigate('/settings?section=security');
  }, [navigate]);

  const handleLogout = useCallback(() => {
    setIsMenuOpen(false);
    dispatch(logout());
    navigate('/login', { replace: true });
  }, [dispatch, navigate]);

  const initials = useMemo(() => {
    if (!user?.name) return 'U';
    const [first = '', second = ''] = user.name.split(' ');
    return (first.charAt(0) + second.charAt(0)).toUpperCase().trim() || first.charAt(0).toUpperCase();
  }, [user?.name]);

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white/70 px-4 py-3 backdrop-blur sm:px-6 sm:py-4">
      <div className="flex items-center gap-3">
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2 md:hidden"
          type="button"
          onClick={onToggleSidebar}
          aria-label="Open navigation"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
          </svg>
          <span className="sr-only">Toggle navigation</span>
        </button>

        <div>
          <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{pageTitle}</h2>
          <p className="hidden text-sm text-slate-500 sm:block">
            Stay on top of your firm&apos;s performance and day-to-day progress.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 shadow-sm md:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Sync data
        </div>
        <div className="relative flex items-center gap-3" ref={menuRef}>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-700">{user?.name ?? 'Anonymous'}</p>
            <p className="text-xs text-slate-500">{user?.role ?? 'Guest'}</p>
          </div>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700 shadow-sm transition hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2"
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={isMenuOpen}
          >
            {initials}
          </button>
          {isMenuOpen ? (
            <div
              className="absolute right-0 top-14 w-56 origin-top-right rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg ring-1 ring-black/5"
              role="menu"
            >
              <button
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-slate-600 transition hover:bg-slate-100 hover:text-primary-600"
                type="button"
                onClick={handleEditProfile}
                role="menuitem"
              >
                Edit profile
              </button>
              <button
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-slate-600 transition hover:bg-slate-100 hover:text-primary-600"
                type="button"
                onClick={handleChangePassword}
                role="menuitem"
              >
                Change password
              </button>
              <div className="my-1 h-px bg-slate-100" />
              <button
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-rose-600 transition hover:bg-rose-50"
                type="button"
                onClick={handleLogout}
                role="menuitem"
              >
                Log out
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
