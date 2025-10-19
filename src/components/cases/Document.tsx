import { useState } from 'react';
import { Button } from '../button/Button';

type DocumentStatus = 'Processed' | 'Analyzing' | 'Pending';

interface CaseDocument {
  id: number;
  name: string;
  type: string;
  date: string;
  status: DocumentStatus;
  size: string;
}

const documentsData: CaseDocument[] = [
  { id: 1, name: 'Net Worth Statement.pdf', type: 'Financial Statement', date: 'May 1, 2023', status: 'Processed', size: '2.4 MB' },
  { id: 2, name: 'Chase Bank Statement - Jan 2023.pdf', type: 'Bank Statement', date: 'May 2, 2023', status: 'Processed', size: '1.8 MB' },
  { id: 3, name: 'Chase Bank Statement - Feb 2023.pdf', type: 'Bank Statement', date: 'May 2, 2023', status: 'Processed', size: '1.7 MB' },
  { id: 4, name: 'Vanguard Investment Account.pdf', type: 'Investment Statement', date: 'May 3, 2023', status: 'Processed', size: '3.2 MB' },
  { id: 5, name: 'Mortgage Statement.pdf', type: 'Mortgage', date: 'May 3, 2023', status: 'Analyzing', size: '1.1 MB' },
  { id: 6, name: 'Credit Card Statement.pdf', type: 'Credit Card', date: 'May 4, 2023', status: 'Pending', size: '0.9 MB' },
];

const statusColors: Record<DocumentStatus, string> = {
  Processed: 'bg-green-100 text-green-700',
  Analyzing: 'bg-blue-100 text-blue-700',
  Pending: 'bg-gray-100 text-gray-700',
};

const tabOptions = [
  { id: 'all', label: 'All Documents' },
  { id: 'financial', label: 'Financial' },
  { id: 'bank', label: 'Bank Statements' },
  { id: 'other', label: 'Other' },
];

const Document = () => {
  const [search, setSearch] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredDocuments = documentsData.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());

    // logic tab
    let matchesTab = false;
    switch (activeTab) {
      case 'all':
        matchesTab = true;
        break;
      case 'financial':
        matchesTab = doc.type.toLowerCase().includes('financial');
        break;
      case 'bank':
        matchesTab = doc.type.toLowerCase().includes('bank');
        break;
      case 'other':
        matchesTab = !doc.type.toLowerCase().includes('financial') && !doc.type.toLowerCase().includes('bank');
        break;
      default:
        matchesTab = true;
    }

    return matchesSearch && matchesTab;
  });

  return (
    <div className="rounded-lg p-6 mt-2 bg-white shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Documents</h2>
      <p className="text-sm text-gray-500 mb-4">All uploaded documents for this case</p>

      <div className="flex gap-2 border-b border-slate-200 mb-4">
        {tabOptions.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === tab.id
                ? 'bg-blue-50 border-b-2 border-blue-500 text-blue-600'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search documents..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-1/3"
        />
        <Button variant="primary">Upload New Document</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b">
              {['Name', 'Type', 'Date Added', 'Status', 'Size', 'Actions'].map(header => (
                <th key={header} className="py-2 px-3 text-gray-600">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredDocuments.map(doc => (
              <tr key={doc.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-3">{doc.name}</td>
                <td className="py-2 px-3">{doc.type}</td>
                <td className="py-2 px-3">{doc.date}</td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded text-sm ${statusColors[doc.status]}`}>
                    {doc.status}
                  </span>
                </td>
                <td className="py-2 px-3">{doc.size}</td>
                <td className="py-2 px-3 flex space-x-2">
                  <button className="text-gray-500 hover:text-gray-700">👁️</button>
                  <button className="text-gray-500 hover:text-gray-700">⬇️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Document;
