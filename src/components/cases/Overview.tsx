import type { CaseDetailsQuery } from "../../__generated__/CaseDetailsQuery.graphql";

type CaseDetailsData = Extract<
  CaseDetailsQuery["response"]["node"],
  { readonly __typename: "Case" }
>;

type OverviewProps = {
  caseInfo: CaseDetailsData;
  documentsCount: number;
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

const Overview = ({ caseInfo, documentsCount }: OverviewProps) => {
  return (
    <div className="space-y-6">
      {/* Case Summary */}
      <div className="rounded-lg p-6 bg-white shadow-sm">
        <h2 className="text-xl font-semibold mb-2">Case Summary</h2>
        <p className="text-gray-500 text-sm mb-4">Overview of case details and progress</p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-gray-500 text-sm">Client</p>
            <p className="font-medium">{caseInfo.client?.name ?? "—"}</p>
            <p className="text-gray-400 text-xs">
              Filed: {formatDate(caseInfo.filingDate)}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Status</p>
            <p className="font-medium text-blue-600">{caseInfo.status ?? "Pending"}</p>
            <p className="text-gray-400 text-xs">
              Last updated: {formatDate(caseInfo.updatedAt)}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Documents</p>
            <p className="font-medium">{documentsCount} document(s) uploaded</p>
            <p className="text-gray-400 text-xs text-ellipsis">
              Case code: {caseInfo.caseCode ?? "—"}
            </p>
          </div>
        </div>

        {/* Analysis Progress */}
        <div className="space-y-2">
          <p className="text-gray-500 text-sm mb-1">Analysis Progress</p>
          {[
            { name: 'Document Processing', value: 100 },
            { name: 'Financial Analysis', value: 85 },
            { name: 'Anomaly Detection', value: 70 },
          ].map((item) => (
            <div key={item.name} className="mb-2">
              <p className="text-sm mb-1">{item.name}</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{ width: `${item.value}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{item.value}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Financial Summary & Timeline */}
      <div className="grid grid-cols-2 gap-6">
        {/* Financial Summary */}
        <div className="bg-white p-6 rounded-lg">
          <h3 className="font-semibold text-lg mb-4">Financial Summary</h3>
          <p className="text-green-600 font-bold text-xl mb-4">Net Worth: $1,245,800</p>
          <div className="flex justify-between mb-2">
            <p className="text-gray-500">Assets</p>
            <p className="font-medium">$1,890,500</p>
          </div>
          <div className="flex justify-between mb-4">
            <p className="text-gray-500">Liabilities</p>
            <p className="font-medium">$644,700</p>
          </div>

          <p className="text-gray-500 mb-2">Top Assets</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Primary Residence: $850,000</li>
            <li>Investment Portfolio: $425,000</li>
            <li>Retirement Accounts: $310,000</li>
          </ul>
        </div>

        {/* Case Timeline */}
        <div className="bg-white p-6 rounded-lg">
          <h3 className="font-semibold text-lg mb-4">Case Timeline</h3>
          <div className="space-y-4">
            <div>
              <p className="font-medium text-red-600">Suspicious Transactions Detected</p>
              <p className="text-gray-500 text-sm">3 unusual transactions flagged in joint account</p>
              <p className="text-gray-400 text-xs">2 days ago</p>
            </div>
            <div>
              <p className="font-medium text-blue-600">New Documents Added</p>
              <p className="text-gray-500 text-sm">Bank statements and investment records uploaded</p>
              <p className="text-gray-400 text-xs">1 week ago</p>
            </div>
            <div>
              <p className="font-medium text-green-600">Case Created</p>
              <p className="text-gray-500 text-sm">Initial documents processed and case file created</p>
              <p className="text-gray-400 text-xs">May 1, 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
