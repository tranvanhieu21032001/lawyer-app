import { graphql, useLazyLoadQuery } from "react-relay";
import type { TeamManagementQuery } from "../../__generated__/TeamManagementQuery.graphql";

const TEAM_MANAGEMENT_QUERY = graphql`
  query TeamManagementQuery {
    users {
      edges {
        node {
          id
          firstName
          lastName
          email
          role
          jobTitle
          isActive
          avatarUrl
          createdAt
          updatedAt
        }
      }
    }
    roles {
      name
      description
      permissions
      createdAt
      updatedAt
    }
  }
`;

const formatDate = (value?: string | null) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString();
};

const buildMemberName = (user: {
  firstName: string | null | undefined;
  lastName: string | null | undefined;
  email: string;
}) => {
  const parts = [user.firstName, user.lastName].filter(Boolean);
  if (parts.length) {
    return parts.join(" ");
  }
  return user.email;
};

export function TeamManagement() {
  const data = useLazyLoadQuery<TeamManagementQuery>(
    TEAM_MANAGEMENT_QUERY,
    {},
    {
      fetchPolicy: "store-and-network",
    }
  );

  const members =
    data.users?.edges
      ?.map((edge) => edge?.node)
      .filter((node): node is NonNullable<typeof node> => Boolean(node)) ?? [];

  const roles = data.roles ?? [];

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
                <th className="px-4 py-2 font-medium text-slate-600">
                  Job Title
                </th>
                <th className="px-4 py-2 font-medium text-slate-600">Role</th>
                <th className="px-4 py-2 font-medium text-slate-600">Status</th>
                <th className="px-4 py-2 font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-sm text-slate-500"
                  >
                    No team members found.
                  </td>
                </tr>
              ) : (
                members.map((member) => (
                  <tr key={member.id} className="border-b last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-100">
                          {member.avatarUrl ? (
                            <img
                              src={member.avatarUrl}
                              alt={buildMemberName({
                                firstName: member.firstName,
                                lastName: member.lastName,
                                email: member.email ?? "",
                              })}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-slate-500">
                              {buildMemberName({
                                firstName: member.firstName,
                                lastName: member.lastName,
                                email: member.email ?? "",
                              })
                                .split(" ")
                                .map((part) => part.charAt(0).toUpperCase())
                                .join("")
                                .slice(0, 2)}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            {buildMemberName({
                              firstName: member.firstName,
                              lastName: member.lastName,
                              email: member.email ?? "",
                            })}
                          </p>
                          <p className="text-xs text-slate-400">
                            Joined {formatDate(member.createdAt)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {member.email ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {member.jobTitle ?? "—"}
                    </td>
                    <td className="px-4 py-3">{member.role ?? "—"}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          member.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {member.isActive ? "Active" : "Invited"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-sm text-blue-600 hover:underline">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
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
          {roles.length === 0 ? (
            <p className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              No roles found. Configure roles in the admin console.
            </p>
          ) : (
            roles.map((role) => {
              const permissionCount = role.permissions?.length ?? 0;
              return (
                <div
                  key={role.name}
                  className="flex flex-col gap-3 border rounded-lg px-4 py-3 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-medium text-slate-800">{role.name}</p>
                    <p className="text-sm text-slate-500">
                      {role.description || "No description provided."}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Updated {formatDate(role.updatedAt)} •{" "}
                      {permissionCount} permission
                      {permissionCount === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {role.permissions?.slice(0, 3).map((permission) => (
                      <span
                        key={permission}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        {permission}
                      </span>
                    ))}
                    {permissionCount > 3 ? (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                        +{permissionCount - 3} more
                      </span>
                    ) : null}
                    <button className="text-sm border rounded-md px-3 py-1 hover:bg-slate-50">
                      Edit Role
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
