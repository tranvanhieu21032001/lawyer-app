import { useState } from "react";
import { SelectFilter } from "../../components/select/SelectFilter";

export function DocumentsPage() {
  // 🔹 State cho filter
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [authorFilter, setAuthorFilter] = useState("All Authors");
  const [dateFilter, setDateFilter] = useState("");

  // 🔹 State cho checkbox
  const [onlyFlagged, setOnlyFlagged] = useState(false);
  const [recentDocs, setRecentDocs] = useState(false);
  const [fullTextSearch, setFullTextSearch] = useState(false);

  const typeOptions = ["All Types", "Brief", "Checklist", "Contract", "Template"];
  const authorOptions = ["All Authors", "Alex Nguyen", "Bella Tran", "Other"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Document search</h3>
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

      {/* Search bar */}
      <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <input
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          placeholder="Search by matter ID, author, or document type..."
          type="search"
        />
        <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
          Filters
        </button>
      </div>

      {/* Filters row */}
      <div className="grid gap-4 md:grid-cols-3">
        <SelectFilter
          options={typeOptions}
          value={typeFilter}
          onChange={setTypeFilter}
          className="w-full"
        />
        <SelectFilter
          options={authorOptions}
          value={authorFilter}
          onChange={setAuthorFilter}
          className="w-full"
        />
        <div className="relative">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* ✅ Checkbox filters */}
      <div className="flex flex-wrap items-center gap-6 text-sm text-slate-700">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyFlagged}
            onChange={(e) => setOnlyFlagged(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          Only flagged documents
        </label>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={recentDocs}
            onChange={(e) => setRecentDocs(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          Recent documents (last 30 days)
        </label>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={fullTextSearch}
            onChange={(e) => setFullTextSearch(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          Full text search
        </label>
      </div>
    </div>
  );
}
