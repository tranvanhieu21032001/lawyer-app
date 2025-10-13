import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/button/Button";
import { SelectFilter } from "../../components/select/SelectFilter";

type CaseStatus = "Completed" | "Issues Detected" | "In Progress" | "Pending";

type CaseRecord = {
  id: string;
  caseName: string;
  client: string;
  created: string;
  status: CaseStatus;
  issues: string;
};

const casesData: CaseRecord[] = [
  { id: "001", caseName: "Smith v. Smith", client: "John Smith", created: "May 1, 2023", status: "Completed", issues: "None" },
  { id: "002", caseName: "Johnson Divorce", client: "Sarah Johnson", created: "May 5, 2023", status: "Issues Detected", issues: "3 issues" },
  { id: "003", caseName: "Williams Financial Review", client: "Robert Williams", created: "May 10, 2023", status: "In Progress", issues: "None" },
  { id: "004", caseName: "Davis Asset Analysis", client: "Emily Davis", created: "May 15, 2023", status: "Completed", issues: "None" },
  { id: "005", caseName: "Miller Divorce", client: "James Miller", created: "May 20, 2023", status: "Issues Detected", issues: "2 issues" },
  { id: "006", caseName: "Wilson v. Wilson", client: "Michael Wilson", created: "May 25, 2023", status: "In Progress", issues: "None" },
  { id: "007", caseName: "Taylor Financial Analysis", client: "Jennifer Taylor", created: "June 1, 2023", status: "Pending", issues: "None" },
];

const statusColors: Record<CaseStatus, string> = {
  Completed: "bg-green-50 text-green-600",
  "Issues Detected": "bg-red-50 text-red-600",
  "In Progress": "bg-yellow-50 text-yellow-600",
  Pending: "bg-gray-50 text-gray-600",
};

const CASE_FILTERS = ["All", "Active", "Flagged", "Completed"] as const;
type CaseFilter = (typeof CASE_FILTERS)[number];

export function CasesPage() {
  const [filter, setFilter] = useState<CaseFilter>("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredCases = casesData.filter((c) => {
    const matchSearch =
      c.caseName.toLowerCase().includes(search.toLowerCase()) ||
      c.client.toLowerCase().includes(search.toLowerCase());
    const matchFilter = (() => {
      if (filter === "All") {
        return true;
      }
      if (filter === "Flagged") {
        return c.status === "Issues Detected";
      }
      if (filter === "Active") {
        return c.status === "In Progress";
      }
      return c.status === filter;
    })();
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <header className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Case roster</h3>
          <p className="text-sm text-slate-500">
            Track progress and status for every active matter.
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate("/cases/new")}>New Case</Button>
      </header>

      {/* Search + Dropdown Filter */}
      <div className="flex items-center gap-2 mb-2">
        <input
          type="text"
          placeholder="Search cases by name, client, or case number..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <SelectFilter
          options={CASE_FILTERS}
          value={filter}
          onChange={(next) => setFilter(next as CaseFilter)}
        />
      </div>

      {/* 🟦 Tab Filter */}
      <div className="flex gap-2 border-b border-slate-200 mb-4">
        {CASE_FILTERS.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors
              ${
                filter === option
                  ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                  : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
              }`}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-hidden">
        <div className="overflow-x-auto w-full rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Case Name
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Client
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Created
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Status
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Issues
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCases.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                  {c.caseName}
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {c.client}
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {c.created}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusColors[c.status]}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td
                  className={`px-4 py-3 text-sm whitespace-nowrap ${
                    c.issues !== "None"
                      ? "text-red-500 font-medium"
                      : "text-slate-500"
                  }`}
                >
                  {c.issues}
                </td>
                <td className="px-4 py-3 text-blue-600 font-medium cursor-pointer whitespace-nowrap">
                  View Details
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      </div>
      {/* Footer */}
      <div className="flex justify-between items-center mt-4 text-sm text-slate-500">
        <span>
          Showing {filteredCases.length} of {casesData.length} cases
        </span>
        <div className="flex gap-2">
          <button className="rounded-lg border border-slate-200 px-3 py-1">
            Previous
          </button>
          <button className="rounded-lg border border-slate-200 px-3 py-1">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
