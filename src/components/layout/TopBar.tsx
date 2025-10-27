import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { graphql, useLazyLoadQuery } from 'react-relay';
import { useAppDispatch } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';
import { ReactSVG } from 'react-svg';
import icSearch from '../../assets/icons/common/search.svg';
import icSun from '../../assets/icons/common/sun.svg';
import icMoon from '../../assets/icons/common/moon.svg';
import icNotifications from '../../assets/icons/common/notifications.svg';
import type { TopBarUserQuery } from '../../__generated__/TopBarUserQuery.graphql';

type TopBarProps = {
  onToggleSidebar: () => void;
};

const TOP_BAR_USER_QUERY = graphql`
  query TopBarUserQuery {
    me {
      id
      firstName
      lastName
      email
      avatarUrl
      role
    }
  }
`;

export function TopBar({ onToggleSidebar }: TopBarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const data = useLazyLoadQuery<TopBarUserQuery>(TOP_BAR_USER_QUERY, {});
  const user = data.me;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [isDarkTheme, setDarkTheme] = useState(false)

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

  const displayName = useMemo(() => {
    if (!user) {
      return 'Anonymous';
    }
    const parts = [user.firstName, user.lastName].filter(Boolean);
    if (parts.length) {
      return parts.join(' ');
    }
    return user.email ?? 'Anonymous';
  }, [user]);

  const initials = useMemo(() => {
    if (!user) {
      return 'U';
    }
    const parts = [user.firstName, user.lastName].filter(Boolean);
    if (parts.length) {
      return parts
        .map((part) => part?.charAt(0).toUpperCase() ?? '')
        .join('')
        .slice(0, 2) || 'U';
    }
    const emailInitial = user.email?.charAt(0);
    return emailInitial ? emailInitial.toUpperCase() : 'U';
  }, [user]);

  return (
    <header className="flex items-center justify-between border-b z-[9999] border-slate-200 bg-white/70 px-4 py-3 backdrop-blur sm:px-6 sm:py-4">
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
        <div className="relative w-60 md:w-96 text-gray-600">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <ReactSVG src={icSearch} />
          </div>

          <input
            type="search"
            name="search"
            id="search"
            className="block w-full rounded-md border-0 py-2 h-10 pl-10 outline-none text-gray-700 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-1 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            placeholder={`Search ${pageTitle.toLowerCase()}...`}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div onClick={()=> setDarkTheme(!isDarkTheme)} className="hidden items-center gap-2 rounded-full bg-white p-2 text-sm text-slate-500 shadow-sm md:flex">
          {isDarkTheme ? <ReactSVG src={icMoon}/> : <ReactSVG src={icSun}/>}
        </div>
          <div className="hidden items-center gap-2 rounded-full bg-white p-2 text-sm text-slate-500 shadow-sm md:flex relative">
             <span className="h-2 w-2 rounded-full bg-red-500 absolute top-1 right-1" />
          <ReactSVG src={icNotifications}/>
        </div>
        <div className="relative flex items-center gap-3" ref={menuRef}>
          <div className="hidden lg:block text-right">
            <p className="text-sm font-medium text-slate-700">{displayName}</p>
            <p className="text-xs text-slate-500">{user?.role ?? 'Guest'}</p>
          </div>
          <button
            className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-primary-100 text-sm font-semibold text-primary-700 shadow-sm transition hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2"
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={isMenuOpen}
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={`${displayName}'s avatar`}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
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
