import { useMemo, useState } from "react";
import { Button } from "../button/Button";
import { DocumentType } from "../../features/documents/types";

type DocumentStatus = "Processed" | "Analyzing" | "Pending" | "Unknown" | string;

type CaseDocument = {
  id: string;
  fileName: string;
  type?: string | null;
  status?: string | null;
  size?: number | null;
  createdAt?: string | null;
};

type DocumentProps = {
  documents: CaseDocument[];
};

const TAB_OPTIONS = [
  { id: "all", label: "All Documents" },
  { id: DocumentType.Financial, label: "Financial" },
  { id: DocumentType.BankStatements, label: "Bank Statements" },
  { id: "other", label: "Other" },
] as const;

const statusColors: Record<DocumentStatus, string> = {
  Processed: "bg-green-100 text-green-700",
  Analyzing: "bg-blue-100 text-blue-700",
  Pending: "bg-amber-100 text-amber-700",
  Unknown: "bg-slate-100 text-slate-600",
};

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

const formatSize = (value?: number | null) => {
  if (!value) {
    return "—";
  }
  if (value < 1024) {
    return `${value} B`;
  }
  if (value < 1024 * 1024) {
    return `${(value / 1024).toFixed(1)} KB`;
  }
  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
};

const normalizeStatus = (status?: string | null): DocumentStatus => {
  if (!status) {
    return "Unknown";
  }
  switch (status.toLowerCase()) {
    case "processed":
    case "completed":
      return "Processed";
    case "analyzing":
    case "inprogress":
      return "Analyzing";
    case "pending":
      return "Pending";
    default:
      return status;
  }
};

const Document = ({ documents }: DocumentProps) => {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof TAB_OPTIONS)[number]["id"]>("all");

  const filteredDocuments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return documents.filter((document) => {
      const matchesSearch = query
        ? [document.fileName, document.type, normalizeStatus(document.status)]
            .filter(Boolean)
            .some((field) => field!.toString().toLowerCase().includes(query))
        : true;

      if (!matchesSearch) {
        return false;
      }

      if (activeTab === "all") {
        return true;
      }

      if (activeTab === "other") {
        if (!document.type) {
          return true;
        }
        const normalized = document.type.toLowerCase();
        return (
          !normalized.includes(DocumentType.Financial.toLowerCase()) &&
          !normalized.includes(DocumentType.BankStatements.toLowerCase())
        );
      }

      return document.type?.toLowerCase() === activeTab.toLowerCase();
    });
  }, [documents, search, activeTab]);

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-2">Documents</h2>
      <p className="text-sm text-gray-500 mb-4">
        All uploaded documents for this case.
      </p>

      <div className="flex gap-2 border-b border-slate-200 mb-4">
        {TAB_OPTIONS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === tab.id
                ? "bg-blue-50 border-b-2 border-blue-500 text-blue-600"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
        <input
          type="text"
          placeholder="Search documents..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full md:w-1/3 rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <Button variant="primary">Upload New Document</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b bg-slate-50">
              {["Name", "Type", "Date Added", "Status", "Size", "Actions"].map(
                (header) => (
                  <th key={header} className="py-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filteredDocuments.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-6 px-3 text-center text-sm text-slate-500"
                >
                  No documents found.
                </td>
              </tr>
            ) : (
              filteredDocuments.map((document) => {
                const status = normalizeStatus(document.status);
                const badgeClass =
                  statusColors[status] ?? "bg-slate-100 text-slate-600";

                return (
                  <tr key={document.id} className="border-b hover:bg-slate-50">
                    <td className="py-2 px-3 text-sm font-medium text-slate-800">
                      {document.fileName}
                    </td>
                    <td className="py-2 px-3 text-sm text-slate-600">
                      {document.type ?? "—"}
                    </td>
                    <td className="py-2 px-3 text-sm text-slate-600">
                      {formatDate(document.createdAt)}
                    </td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${badgeClass}`}>
                        {status}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-sm text-slate-600">
                      {formatSize(document.size)}
                    </td>
                    <td className="py-2 px-3 flex gap-2 text-lg text-slate-400">
                      <button className="transition hover:text-slate-600" aria-label="View document">
                        👁️
                      </button>
                      <button className="transition hover:text-slate-600" aria-label="Download document">
                        ⬇️
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Document;
