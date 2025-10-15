export const statusColors = {
  Active: "bg-green-50 text-green-600",
  Completed: "bg-slate-100 text-slate-600",
  Pending: "bg-yellow-50 text-yellow-600",
} as const;

export type ClientStatus = keyof typeof statusColors;

export type ClientRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  cases: string;
  status: ClientStatus;
  lastActivity: string;
};

export const clientsData: ClientRecord[] = [
  {
    id: "client-001",
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "(555) 123-4567",
    cases: "1 case",
    status: "Active",
    lastActivity: "2 days ago",
  },
  {
    id: "client-002",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "(555) 234-5678",
    cases: "1 case",
    status: "Active",
    lastActivity: "1 week ago",
  },
  {
    id: "client-003",
    name: "Robert Williams",
    email: "robert.williams@example.com",
    phone: "(555) 345-6789",
    cases: "1 case",
    status: "Active",
    lastActivity: "3 days ago",
  },
  {
    id: "client-004",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "(555) 456-7890",
    cases: "1 case",
    status: "Completed",
    lastActivity: "2 weeks ago",
  },
  {
    id: "client-005",
    name: "James Miller",
    email: "james.miller@example.com",
    phone: "(555) 567-8901",
    cases: "1 case",
    status: "Active",
    lastActivity: "1 day ago",
  },
  {
    id: "client-006",
    name: "Michael Wilson",
    email: "michael.wilson@example.com",
    phone: "(555) 678-9012",
    cases: "1 case",
    status: "Active",
    lastActivity: "5 days ago",
  },
  {
    id: "client-007",
    name: "Jennifer Taylor",
    email: "jennifer.taylor@example.com",
    phone: "(555) 789-0123",
    cases: "1 case",
    status: "Pending",
    lastActivity: "Just now",
  },
];

export const recentActivity = [
  { name: "John Smith", action: "Uploaded new financial documents", time: "2 days ago" },
  { name: "Sarah Johnson", action: "Scheduled a consultation", time: "1 week ago" },
  { name: "Robert Williams", action: "Updated contact information", time: "3 days ago" },
  { name: "Emily Davis", action: "Reviewed case summary", time: "2 weeks ago" },
  { name: "James Miller", action: "Requested document copies", time: "1 day ago" },
];

export const reminders = [
  {
    title: "Document Request Due",
    description: "Sarah Johnson needs to provide bank statements",
    due: "Due tomorrow",
    color: "text-red-500",
  },
  {
    title: "Follow-up Call",
    description: "Schedule follow-up with Robert Williams",
    due: "Due in 3 days",
    color: "text-yellow-500",
  },
  {
    title: "Case Review",
    description: "Review James Miller case analysis",
    due: "Due in 1 week",
    color: "text-blue-500",
  },
];
 
export type CaseStatus = "Completed" | "Issues Detected" | "In Progress" | "Pending";
type CaseRecord = {
  id: string;
  caseName: string;
  client: string;
  created: string;
  status: CaseStatus;
  issues: string;
};

 export const casesData: CaseRecord[] = [
  { id: "001", caseName: "Smith v. Smith", client: "John Smith", created: "May 1, 2023", status: "Completed", issues: "None" },
  { id: "002", caseName: "Johnson Divorce", client: "Sarah Johnson", created: "May 5, 2023", status: "Issues Detected", issues: "3 issues" },
  { id: "003", caseName: "Williams Financial Review", client: "Robert Williams", created: "May 10, 2023", status: "In Progress", issues: "None" },
  { id: "004", caseName: "Davis Asset Analysis", client: "Emily Davis", created: "May 15, 2023", status: "Completed", issues: "None" },
  { id: "005", caseName: "Miller Divorce", client: "James Miller", created: "May 20, 2023", status: "Issues Detected", issues: "2 issues" },
  { id: "006", caseName: "Wilson v. Wilson", client: "Michael Wilson", created: "May 25, 2023", status: "In Progress", issues: "None" },
  { id: "007", caseName: "Taylor Financial Analysis", client: "Jennifer Taylor", created: "June 1, 2023", status: "Pending", issues: "None" },
];
