const clients = [
  {
    id: 'CL-001',
    name: 'GreenLeaf Corporation',
    type: 'Corporate',
    contact: 'Amelia Green',
    email: 'amelia.green@greenleaf.com',
    status: 'Active'
  },
  {
    id: 'CL-002',
    name: 'Southern Bank',
    type: 'Corporate',
    contact: 'Michael Le',
    email: 'michael.le@southernbank.com',
    status: 'Onboarding'
  },
  {
    id: 'CL-003',
    name: 'Hannah Tran',
    type: 'Individual',
    contact: 'Hannah Tran',
    email: 'hannah.tran@example.com',
    status: 'Inactive'
  }
];

export function ClientsPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Clients</h3>
          <p className="text-sm text-slate-500">
            Maintain contact records and engagement status for each client.
          </p>
        </div>
        <button className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700">
          Add client
        </button>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ul className="divide-y divide-slate-200">
          {clients.map((client) => (
            <li key={client.id} className="flex flex-col gap-4 px-6 py-5 md:flex-row md:items-center">
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">{client.name}</p>
                <p className="text-xs text-slate-500">{client.type}</p>
              </div>
              <div className="flex-1 text-sm text-slate-600">
                <p>Contact: {client.contact}</p>
                <p>Email: {client.email}</p>
              </div>
              <div>
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                    client.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-600'
                      : client.status === 'Onboarding'
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {client.status}
                </span>
              </div>
              <div className="flex gap-2 text-sm">
                <button className="rounded-lg border border-slate-200 px-3 py-2 font-medium text-slate-600 hover:border-primary-200 hover:text-primary-600">
                  View details
                </button>
                <button className="rounded-lg border border-slate-200 px-3 py-2 font-medium text-slate-600 hover:border-primary-200 hover:text-primary-600">
                  Send email
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
