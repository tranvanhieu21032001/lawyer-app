const recentDocuments = [
  {
    id: 'DOC-2025-021',
    title: 'GreenLeaf Appeal Brief',
    author: 'Alex Nguyen',
    updatedAt: 'Mar 10, 2025',
    tags: ['Appeal', 'Litigation']
  },
  {
    id: 'DOC-2025-022',
    title: 'Credit Facility Due Diligence Checklist',
    author: 'Bella Tran',
    updatedAt: 'Mar 9, 2025',
    tags: ['Checklist', 'Banking']
  }
];

export function DocumentsPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Document search</h3>
          <p className="text-sm text-slate-500">Quickly locate briefs, templates, and knowledge.</p>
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

      <div className="grid gap-4 md:grid-cols-2">
        {recentDocuments.map((document) => (
          <article
            key={document.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{document.id}</span>
              <span>Updated: {document.updatedAt}</span>
            </div>
            <h4 className="mt-3 text-base font-semibold text-slate-900">{document.title}</h4>
            <p className="mt-1 text-sm text-slate-500">Author: {document.author}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {document.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
