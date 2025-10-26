export type CaseStatusValue = 'Pending' | 'InProgress' | 'Completed' | 'IssuesDetected';

export const caseStatusLabels: Record<CaseStatusValue, string> = {
  Pending: 'Pending',
  InProgress: 'In Progress',
  Completed: 'Completed',
  IssuesDetected: 'Issues Detected'
};

export const caseStatusStyles: Record<CaseStatusValue, string> = {
  Pending: 'bg-gray-50 text-gray-600',
  InProgress: 'bg-yellow-50 text-yellow-600',
  Completed: 'bg-green-50 text-green-600',
  IssuesDetected: 'bg-red-50 text-red-600'
};

export const CASE_STATUS_OPTIONS: CaseStatusValue[] = [
  'Pending',
  'InProgress',
  'IssuesDetected',
  'Completed'
];

export const matchesFilter = (status: CaseStatusValue, filter: 'All' | 'Active' | 'Flagged' | 'Completed') => {
  switch (filter) {
    case 'All':
      return true;
    case 'Completed':
      return status === 'Completed';
    case 'Flagged':
      return status === 'IssuesDetected';
    case 'Active':
      return status === 'InProgress' || status === 'Pending';
    default:
      return true;
  }
};
