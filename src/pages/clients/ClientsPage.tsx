import { useState } from "react";
import { SelectFilter } from "../../components/select/SelectFilter";
import { AddClientModal } from "../../components/modals/AddClientModal";
import {
  clientsData,
  statusColors,
  type ClientStatus,
} from "../../constants/common";

const CLIENT_FILTERS = ["All", "Active", "Completed", "Pending"] as const;
type ClientFilter = (typeof CLIENT_FILTERS)[number];

export function ClientsPage() {
  const [filter, setFilter] = useState<ClientFilter>("All");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clients, setClients] = useState(clientsData);

  const filteredClients = clients.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchFilter = filter === "All" ? true : c.status === filter;
    return matchSearch && matchFilter;
  });

  const handleAddClient = (newClient: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    const id = `client-${clients.length + 1}`;
    const defaultStatus: ClientStatus = "Active";
    setClients([
      ...clients,
      {
        id,
        name: newClient.name,
        email: newClient.email,
        phone: newClient.phone,
        status: defaultStatus,
        cases: "0 cases",
        lastActivity: "Just now",
      },
    ]);
  };
  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Clients</h2>
          <p className="text-sm text-slate-500">
            View and manage all your clients
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-black text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-slate-800 transition"
        >
          + Add Client
        </button>
      </header>

      {/* Search + Filter */}
      <div className="flex items-center gap-2 mb-2">
        <input
          type="text"
          placeholder="Search clients by name, email, or phone..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <SelectFilter
          options={CLIENT_FILTERS}
          value={filter}
          onChange={(next) => setFilter(next as ClientFilter)}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 mb-4">
        {CLIENT_FILTERS.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              filter === option
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Clients Table */}
      <div className="overflow-x-auto w-full rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Client
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Contact
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Cases
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Status
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Last Activity
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredClients.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 text-sm font-semibold">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <div>{c.name}</div>
                    <div className="text-xs text-slate-500">ID: {c.id}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span>{c.email}</span>
                    <span>{c.phone}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {c.cases}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusColors[c.status]}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                  {c.lastActivity}
                </td>
                <td className="px-4 py-3 text-blue-600 font-medium cursor-pointer whitespace-nowrap">
                  View Profile
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination footer */}
      <div className="flex justify-between items-center mt-4 text-sm text-slate-500">
        <span>
          Showing {filteredClients.length} of {clients.length} clients
        </span>
        <div className="flex gap-2">
          <button className="rounded-lg border border-slate-200 px-3 py-1 hover:bg-slate-50">
            Previous
          </button>
          <button className="rounded-lg border border-slate-200 px-3 py-1 hover:bg-slate-50">
            Next
          </button>
        </div>
      </div>

      {/* Modal */}
      <AddClientModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddClient}
      />
    </div>
  );
}
