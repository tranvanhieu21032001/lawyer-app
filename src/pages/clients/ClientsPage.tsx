import { useEffect, useMemo, useState, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { useLazyLoadQuery, usePaginationFragment } from "react-relay";
import { SelectFilter } from "../../components/select/SelectFilter";
import { AddClientModal } from "../../components/modals/AddClientModal";
import { statusColors, type ClientStatus } from "../../constants/common";
import { useAppSelector } from "../../app/hooks";
import { selectAccessToken } from "../../features/auth/authSelectors";
import { commitCreateClient } from "../../features/clients/mutations/createClientMutation";
import { commitUpdateClient } from "../../features/clients/mutations/updateClientMutation";
import type { ClientsPageQuery } from "../../__generated__/ClientsPageQuery.graphql";
import type { ClientsPage_clients$key } from "../../__generated__/ClientsPage_clients.graphql";
import type { ClientsPagePaginationQuery } from "../../__generated__/ClientsPagePaginationQuery.graphql";
import {
  CLIENTS_PAGE_QUERY,
  CLIENTS_PAGE_FRAGMENT,
} from "../../features/clients/queries/ClientsPage.graphql";
import { ActionsMenu } from "../../components/actions-menu/ActionsMenu";
import { DetailDrawer } from "../../components/drawers/DetailDrawer";
import toast from "react-hot-toast";

const CLIENT_FILTERS = ["All", "Active", "Completed", "Pending"] as const;
type ClientFilter = (typeof CLIENT_FILTERS)[number];
const PAGE_SIZE = 25;

const formatDateTime = (input?: string | null) => {
  if (!input) return "—";
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleString();
};

export function ClientsPage() {
  const navigate = useNavigate();
  const accessToken = useAppSelector(selectAccessToken);
  const [filter, setFilter] = useState<ClientFilter>("All");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [clientToEdit, setClientToEdit] = useState<any>(null);


  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any>(null);

  useEffect(() => {
    if (!accessToken) {
      navigate("/login", { replace: true });
    }
  }, [accessToken, navigate]);

  const searchVariable = search.trim() ? search.trim() : null;

  const queryData = useLazyLoadQuery<ClientsPageQuery>(
    CLIENTS_PAGE_QUERY,
    {
      first: PAGE_SIZE,
      after: null,
      search: searchVariable,
    },
    {
      fetchPolicy: "store-and-network",
    }
  );

  const { data, loadNext, hasNext, isLoadingNext, refetch } =
    usePaginationFragment<ClientsPagePaginationQuery, ClientsPage_clients$key>(
      CLIENTS_PAGE_FRAGMENT,
      queryData
    );

  const connection = data.clients;

  const clients = useMemo(
    () =>
      connection?.edges
        ?.map((edge) => edge?.node)
        .filter((node): node is NonNullable<typeof node> => Boolean(node)) ??
      [],
    [connection?.edges]
  );

  const totalCount = connection?.totalCount ?? 0;

  const filteredClients = useMemo(
    () =>
      clients.filter((client) =>
        filter === "All" ? true : client.status === filter
      ),
    [clients, filter]
  );

  const handleSearchChange = (value: string) => {
    setSearch(value);
    startTransition(() => {
      refetch(
        {
          first: PAGE_SIZE,
          after: null,
          search: value.trim() ? value.trim() : null,
        },
        { fetchPolicy: "network-only" }
      );
    });
  };

  const handleNextPage = () => {
    if (!hasNext) return;
    loadNext(PAGE_SIZE);
  };

  const handleAddClient = async (input: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    try {
      await commitCreateClient(
        {
          name: input.name.trim(),
          email: input.email.trim(),
          phone: input.phone.trim() || undefined,
          address: input.address.trim() || undefined,
        },
        search
      );
      toast.success("Client added successfully!");
    } catch (error) {
      toast.error("Failed to add client.");
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("unauthorized")
      ) {
        navigate("/login", { replace: true });
        return;
      }
      throw error;
    }
  };

  const handleUpdateClient = async (input: {
  name: string;
  email: string;
  phone: string;
  address: string;
}) => {
  if (!clientToEdit?.id) return;

  try {
    await commitUpdateClient(
      {
        id: clientToEdit.id,
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone.trim() || undefined,
        address: input.address.trim() || undefined,
      },
      search
    );
    toast.success("Client updated successfully!");
  } catch (error) {
    toast.error("Failed to update client.");
    if (
      error instanceof Error &&
      error.message.toLowerCase().includes("unauthorized")
    ) {
      navigate("/login", { replace: true });
      return;
    }
    throw error;
  }
};


  const handleViewProfile = (client: any) => {
    setSelectedClient(client);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedClient(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Clients</h2>
          <p className="text-sm text-slate-500">View and manage all your clients</p>
        </div>
        <button
          onClick={() => {
            setClientToEdit(null);
            setIsModalOpen(true);
          }}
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
          onChange={(event) => handleSearchChange(event.target.value)}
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
      <div className="w-full rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm rounded-2xl">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 rounded-tl-2xl rounded-tr-2xl">
            <tr>
              <th className="px-4 py-3 font-semibold whitespace-nowrap rounded-tl-2xl">
                Client
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Contact
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Status
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Address
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Updated
              </th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isPending || isLoadingNext ? (
              <tr>
                <td
                  className="px-4 py-6 text-center text-slate-500"
                  colSpan={6}
                >
                  Loading clients…
                </td>
              </tr>
            ) : filteredClients.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-6 text-center text-slate-500"
                  colSpan={6}
                >
                  No clients found.
                </td>
              </tr>
            ) : (
              filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 text-sm font-semibold">
                      {client.name.charAt(0)}
                    </div>
                    <div>
                      <div>{client.name}</div>
                      <div className="text-xs text-slate-500">
                        ID: {client.id}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span>{client.email ?? "—"}</span>
                      <span>{client.phone ?? "—"}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        statusColors[client.status] ??
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {client.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                    {client.address ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                    {formatDateTime(client.updatedAt)}
                  </td>
                  <td className="px-4 py-3 text-blue-600 font-medium cursor-pointer whitespace-nowrap">
                    <ActionsMenu
                      actions={[
                        {
                          label: "View Profile",
                          onClick: () => handleViewProfile(client),
                        },
                        {
                          label: "Edit Client",
                          onClick: () => {
                            setClientToEdit({
                              id: client.id,
                              name: client.name,
                              email: client.email || "",
                              phone: client.phone || "",
                              address: client.address || "",
                            });
                            setIsModalOpen(true);
                          },
                        },
                        {
                          label: "Delete",
                          onClick: () => console.log("Delete", client.id),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination footer */}
      <div className="flex justify-between items-center mt-4 text-sm text-slate-500">
        <span>
          Showing {filteredClients.length} of {totalCount} clients
        </span>
        <div className="flex gap-2">
          <button
            className="rounded-lg border border-slate-200 px-3 py-1 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:border-slate-100"
            onClick={handleNextPage}
            disabled={!hasNext || isPending || isLoadingNext}
          >
            Next
          </button>
        </div>
      </div>

      {/* Add Client Modal */}
      <AddClientModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddClient}
        onUpdate={handleUpdateClient} 
        clientToEdit={clientToEdit}
      />

      {/* Detail Drawer */}
      <DetailDrawer
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
        title="Client Detail"
      >
        {selectedClient && (
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <p className="font-medium text-slate-900">Client Name</p>
              <p>{selectedClient.name || "—"}</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">Email</p>
              <p>{selectedClient.email || "—"}</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">Phone</p>
              <p>{selectedClient.phone || "—"}</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">Address</p>
              <p>{selectedClient.address || "—"}</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">Status</p>
              <p>{selectedClient.status}</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">Updated At</p>
              <p>{formatDateTime(selectedClient.updatedAt)}</p>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
