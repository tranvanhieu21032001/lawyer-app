const cases = [
  {
    id: 'LC-2025-001',
    client: 'GreenLeaf Corporation',
    practiceArea: 'Commercial litigation',
    lead: 'Alex Nguyen',
    status: 'In trial',
    nextStep: 'Prepare cross-examination'
  },
  {
    id: 'LC-2025-002',
    client: 'Southern Bank',
    practiceArea: 'Credit agreement review',
    lead: 'Bella Tran',
    status: 'Discovery',
    nextStep: 'Client briefing Mar 14'
  }
];

export function CasesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h3 className="text-lg font-semibold text-slate-900">Case roster</h3>
        <p className="text-sm text-slate-500">Track progress and status for every active matter.</p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Matter ID</th>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Practice area</th>
              <th className="px-4 py-3 font-semibold">Lead attorney</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Next step</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cases.map((caseItem) => (
              <tr key={caseItem.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{caseItem.id}</td>
                <td className="px-4 py-3 text-slate-600">{caseItem.client}</td>
                <td className="px-4 py-3 text-slate-600">{caseItem.practiceArea}</td>
                <td className="px-4 py-3 text-slate-600">{caseItem.lead}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-600">
                    {caseItem.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500">{caseItem.nextStep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
