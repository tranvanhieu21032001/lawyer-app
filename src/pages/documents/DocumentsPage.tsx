import { useMemo, useState, useTransition } from "react";
import { graphql, useLazyLoadQuery } from "react-relay";
import { SelectFilter } from "../../components/select/SelectFilter";
import type { DocumentsPageQuery } from "../../__generated__/DocumentsPageQuery.graphql";
import { DocumentType } from "../../features/documents/types";

const DOCUMENTS_PAGE_QUERY = graphql`
  query DocumentsPageQuery($search: String, $caseId: ID, $type: DocumentType) {
    documents(search: $search, caseId: $caseId, type: $type) {
      totalCount
      edges {
        cursor
        node {
          id
          fileName
          type
          status
          size
          createdAt
          updatedAt
          mimeType
          fileExtension
          key
          uploadedBy {
            id
            firstName
            lastName
          }
        }
      }
      pageInfo {
        startCursor
        endCursor
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

const TYPE_FILTER_OPTIONS = [
  { label: "All Types", value: null },
  { label: "Financial", value: DocumentType.Financial },
  { label: "Bank Statements", value: DocumentType.BankStatements },
  { label: "Other", value: DocumentType.Other },
] as const;

const STATUS_STYLES: Record<string, string> = {
  Processed: "bg-green-100 text-green-700",
  Analyzing: "bg-blue-100 text-blue-700",
  Pending: "bg-amber-100 text-amber-700",
  default: "bg-slate-100 text-slate-600",
};

const formatDateTime = (value?: string | null) => {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleString();
};

const formatSize = (value?: number | null) => {
  if (!value || value < 0) {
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

export function DocumentsPage() {
  const [searchInput, setSearchInput] = useState("");
  const [caseIdInput, setCaseIdInput] = useState("");
  const [selectedTypeLabel, setSelectedTypeLabel] = useState(
    TYPE_FILTER_OPTIONS[0].label
  );
  const [filters, setFilters] = useState<{
    search: string | null;
    caseId: string | null;
    type: DocumentType | null;
  }>({
    search: null,
    caseId: null,
    type: null,
  });
  const [isPending, startTransition] = useTransition();

  const selectedTypeOption = useMemo(
    () =>
      TYPE_FILTER_OPTIONS.find(
        (option) => option.label === selectedTypeLabel
      ) ?? TYPE_FILTER_OPTIONS[0],
    [selectedTypeLabel]
  );

  const queryVariables = useMemo(
    () => ({
      search: filters.search,
      caseId: filters.caseId,
      type: filters.type,
    }),
    [filters]
  );

  const data = useLazyLoadQuery<DocumentsPageQuery>(
    DOCUMENTS_PAGE_QUERY,
    queryVariables,
    {
      fetchPolicy: "store-and-network",
    }
  );

  const documents = useMemo(
    () =>
      data.documents?.edges
        ?.map((edge) => edge?.node)
        .filter((node): node is NonNullable<typeof node> => Boolean(node)) ??
      [],
    [data]
  );

  const totalCount = data.documents?.totalCount ?? 0;

  const handleApplyFilters = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const searchValue = searchInput.trim();
    const caseIdValue = caseIdInput.trim();
    const nextType = selectedTypeOption.value;

    startTransition(() => {
      setFilters({
        search: searchValue ? searchValue : null,
        caseId: caseIdValue ? caseIdValue : null,
        type: nextType,
      });
    });
  };

  const handleReset = () => {
    setSearchInput("");
    setCaseIdInput("");
    setSelectedTypeLabel(TYPE_FILTER_OPTIONS[0].label);
    startTransition(() => {
      setFilters({
        search: null,
        caseId: null,
        type: null,
      });
    });
  };

  const handleTypeChange = (label: string) => {
    setSelectedTypeLabel(label);
    const option =
      TYPE_FILTER_OPTIONS.find((item) => item.label === label) ??
      TYPE_FILTER_OPTIONS[0];
    startTransition(() => {
      setFilters((previous) => ({
        ...previous,
        type: option.value,
      }));
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Document search
          </h3>
          <p className="text-sm text-slate-500">
            Quickly locate briefs, templates, and knowledge.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
            Upload document
          </button>
          <button className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700">
            Create library
          </button>
        </div>
      </header>

      {/* Filters */}
      <form
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        onSubmit={handleApplyFilters}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Search
            </label>
            <input
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
              placeholder="Search by file name, type, or status"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Case ID
            </label>
            <input
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
              placeholder="Filter by Case ID"
              value={caseIdInput}
              onChange={(event) => setCaseIdInput(event.target.value)}
            />
          </div>
          <input
            hidden
            readOnly
            value={selectedTypeOption.value ?? ""}
            aria-hidden
          />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Document type
            </label>
            <SelectFilter
              options={TYPE_FILTER_OPTIONS.map((option) => option.label)}
              value={selectedTypeLabel}
              onChange={handleTypeChange}
              className="w-full"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-300"
            disabled={isPending}
          >
            {isPending ? "Applying…" : "Apply filters"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600"
            disabled={isPending}
          >
            Reset
          </button>
          <div className="ml-auto flex items-center text-xs text-slate-500">
            Showing {documents.length} of {totalCount} document(s)
          </div>
        </div>
      </form>

      {/* Results */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b bg-slate-50">
                {[
                  "Document",
                  "Type",
                  "Status",
                  "Size",
                  "Uploaded By",
                  "Created",
                  "Updated",
                ].map((header) => (
                  <th
                    key={header}
                    className="py-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {documents.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-6 px-3 text-center text-sm text-slate-500"
                  >
                    {isPending ? "Loading documents…" : "No documents found."}
                  </td>
                </tr>
              ) : (
                documents.map((document) => {
                  const badgeClass =
                    STATUS_STYLES[document.status ?? ""] ??
                    STATUS_STYLES.default;
                  const uploader = document.uploadedBy;
                  const uploaderName =
                    uploader && (uploader.firstName || uploader.lastName)
                      ? [uploader.firstName, uploader.lastName]
                          .filter(Boolean)
                          .join(" ")
                      : uploader?.id ?? "—";
                  return (
                    <tr
                      key={document.id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="py-2 px-3 text-sm font-medium text-slate-800">
                        <div>{document.fileName}</div>
                        <div className="text-xs text-slate-400">
                          {document.fileExtension?.toUpperCase() || "—"} •{" "}
                          {document.mimeType || "Unknown MIME"}
                        </div>
                      </td>
                      <td className="py-2 px-3 text-sm text-slate-600">
                        {document.type ?? "—"}
                      </td>
                      <td className="py-2 px-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${badgeClass}`}
                        >
                          {document.status ?? "Unknown"}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-sm text-slate-600">
                        {formatSize(document.size)}
                      </td>
                      <td className="py-2 px-3 text-sm text-slate-600">
                        {uploaderName}
                      </td>
                      <td className="py-2 px-3 text-sm text-slate-600">
                        {formatDateTime(document.createdAt)}
                      </td>
                      <td className="py-2 px-3 text-sm text-slate-600">
                        {formatDateTime(document.updatedAt)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        {data.documents?.pageInfo?.hasNextPage ? (
          <p className="mt-4 rounded-md border border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-700">
            Additional results available. Refine your filters to narrow the
            list.
          </p>
        ) : null}
      </div>
    </div>
  );
}
