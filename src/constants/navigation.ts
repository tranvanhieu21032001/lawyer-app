export type AdminNavItem = {
  to: string;
  label: string;
  description?: string;
};

export const adminNavItems: AdminNavItem[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    description: 'Performance and operational insights'
  },
  {
    to: '/cases',
    label: 'Cases',
    description: 'Monitor every case milestone'
  },
  {
    to: '/documents',
    label: 'Search Documents',
    description: 'Find matter documents in seconds'
  },
  {
    to: '/clients',
    label: 'Clients',
    description: 'Client profiles and engagement history'
  },
  {
    to: '/settings',
    label: 'Settings',
    description: 'System preferences and account controls'
  }
];
