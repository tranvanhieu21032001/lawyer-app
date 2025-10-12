import icDashboard from '../assets/icons/common/dashboard.svg';
import icCases from '../assets/icons/common/cases.svg';
import icSearch from '../assets/icons/common/search.svg';
import icClients from '../assets/icons/common/clients.svg';
import icSettings from '../assets/icons/common/settings.svg';

export type AdminNavItem = {
  to: string;
  label: string;
  icon: string;
  description?: string;
};

export const adminNavItems: AdminNavItem[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: icDashboard,
    description: 'Performance and operational insights'
  },
  {
    to: '/cases',
    label: 'Cases',
    icon: icCases,
    description: 'Monitor every case milestone'
  },
  {
    to: '/documents',
    label: 'Search Documents',
    icon: icSearch,
    description: 'Find matter documents in seconds'
  },
  {
    to: '/clients',
    label: 'Clients',
    icon: icClients,
    description: 'Client profiles and engagement history'
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: icSettings,
    description: 'System preferences and account controls'
  }
];
