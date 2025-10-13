
const members = [
  {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    name: "John Smith",
    email: "john.smith@example.com",
    role: "Analyst",
    status: "Active",
  },
  {
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    role: "Viewer",
    status: "Pending",
  },
];

const roles = [
  {
    name: "Admin",
    description: "Full access to all cases, documents, and settings",
  },
  {
    name: "Analyst",
    description: "Can view and analyze cases, but cannot modify settings",
  },
  {
    name: "Viewer",
    description: "Read-only access to assigned cases",
  },
];

export function TeamManagement() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Team Management
        </h2>
        <p className="text-sm text-slate-500">
          Manage team members and their access permissions
        </p>
      </div>

      {/* Team Members */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold text-slate-800">Team Members</h3>
            <p className="text-sm text-slate-500">
              Manage who has access to your cases and documents
            </p>
          </div>
          <button className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-slate-800">
            Invite Team Member
          </button>
        </div>

        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 border-b text-left">
              <tr>
                <th className="px-4 py-2 font-medium text-slate-600">Name</th>
                <th className="px-4 py-2 font-medium text-slate-600">Email</th>
                <th className="px-4 py-2 font-medium text-slate-600">Role</th>
                <th className="px-4 py-2 font-medium text-slate-600">Status</th>
                <th className="px-4 py-2 font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.email} className="border-b last:border-0">
                  <td className="px-4 py-2">{m.name}</td>
                  <td className="px-4 py-2 text-slate-600">{m.email}</td>
                  <td className="px-4 py-2">{m.role}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        m.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <button className="text-sm text-blue-600 hover:underline">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr />

      {/* Roles and Permissions */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-3">
          Roles and Permissions
        </h3>

        <div className="space-y-3">
          {roles.map((role) => (
            <div
              key={role.name}
              className="flex items-center justify-between border rounded-lg px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-800">{role.name}</p>
                <p className="text-sm text-slate-500">{role.description}</p>
              </div>
              <button className="text-sm border rounded-md px-3 py-1 hover:bg-slate-50">
                Edit Role
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
