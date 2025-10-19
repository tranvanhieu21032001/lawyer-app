import { useMemo, useState, type JSX } from "react";
import { Button } from "../button/Button";

interface ReconciliationItem {
  category: string;
  declared: string;
  verified: string;
  difference: string;
  status: string;
  statusClass: string;
}

const DocumentReconciliationUI = () => {
  const data: ReconciliationItem[] = useMemo(
    () => [
      {
        category: "Real Estate",
        declared: "$850,000",
        verified: "$850,000",
        difference: "$0",
        status: "Verified",
        statusClass: "bg-green-100 text-green-700",
      },
      {
        category: "Investments",
        declared: "$485,000",
        verified: "$425,000",
        difference: "-$60,000",
        status: "Discrepancy",
        statusClass: "bg-red-100 text-red-700",
      },
      {
        category: "Retirement Accounts",
        declared: "$310,000",
        verified: "$310,000",
        difference: "$0",
        status: "Verified",
        statusClass: "bg-green-100 text-green-700",
      },
      {
        category: "Cash/Bank Accounts",
        declared: "$185,500",
        verified: "$185,500",
        difference: "$0",
        status: "Verified",
        statusClass: "bg-green-100 text-green-700",
      },
    ],
    []
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 w-full mt-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        Document Reconciliation
      </h2>
      <p className="text-sm text-gray-500">
        Comparison between Net Worth Statement and supporting documents
      </p>

      {/* Header and Button */}
      <div className="flex justify-between items-center pb-2 border-b border-gray-200">
        <h3 className="text-lg font-medium text-blue-700 flex items-center">
          <span className="mr-2">📄</span> Net Worth Statement
        </h3>
        <Button variant="secondary">View Document</Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4">
                Category
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Declared Value
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Verified Value
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Difference
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                  {item.category}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 text-right">
                  {item.declared}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 text-right">
                  {item.verified}
                </td>
                <td
                  className={`px-4 py-3 whitespace-nowrap text-sm text-right ${
                    item.difference.includes("-")
                      ? "text-red-600 font-medium"
                      : "text-gray-900"
                  }`}
                >
                  {item.difference}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-center">
                  <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${item.statusClass}`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-2">
        <p className="text-sm text-gray-500 flex items-center">
          <span className="mr-1 cursor-pointer">👆</span> Click on any
          discrepancy to see detailed explanation
        </p>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
          View All Discrepancies <span className="ml-1">→</span>
        </button>
      </div>
    </div>
  );
};

type TabId = "all" | "financial" | "bank" | "other";

interface FinancialTotals {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
}

interface Finding {
  type: string;
  text: string;
  color: string;
}

interface DistributionDatum {
  label: string;
  value: string;
}

const Financial = () => {
  const [activeTab, setActiveTab] = useState<TabId>("all");

  const financialData: FinancialTotals = {
    totalAssets: 1890500,
    totalLiabilities: 644700,
    netWorth: 1245800,
  };

  const tabOptions: Array<{ id: TabId; label: string }> = [
    { id: "all", label: "All Documents" },
    { id: "financial", label: "Financial" },
    { id: "bank", label: "Bank Statements" },
    { id: "other", label: "Other" },
  ];

  const keyFindings: Finding[] = [
    {
      type: "Discrepancy detected",
      text: "Net Worth Statement declares $1.95M in assets, but supporting documents only verify $1.89M.",
      color: "text-red-600",
    },
    {
      type: "Potential hidden asset",
      text: "Recurring transfers to unknown account detected in bank statements.",
      color: "text-orange-600",
    },
    {
      type: "Unusual spending pattern",
      text: "Large cash withdrawals totaling $15,000 in February 2023.",
      color: "text-yellow-600",
    },
  ];

  const assetData: DistributionDatum[] = [
    { label: "Real Estate (45%)", value: "$850,000" },
    { label: "Investments (22%)", value: "$425,000" },
    { label: "Retirement (16%)", value: "$310,000" },
  ];

  const assetDataRight: DistributionDatum[] = [
    { label: "Cash/Bank (10%)", value: "$185,500" },
    { label: "Vehicles (5%)", value: "$95,000" },
    { label: "Personal Property (2%)", value: "$25,000" },
  ];

  const liabilityData: DistributionDatum[] = [
    { label: "Mortgage (78%)", value: "$505,000" },
    { label: "Auto Loans (14%)", value: "$89,700" },
  ];

  const liabilityDataRight: DistributionDatum[] = [
    { label: "Credit Cards (8%)", value: "$50,000" },
  ];

  interface DistributionItemProps {
    label: string;
    value: string;
  }

  const DistributionItem = ({ label, value }: DistributionItemProps) => (
    <div className="flex justify-between py-1 border-b border-gray-100 last:border-b-0">
      <span className="text-gray-700">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  );

  const formatCurrency = (value: number) => {
    return value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  const AllDocumentsUI = (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <div className="p-4 border rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Total Assets</p>
          <p className="text-xl font-bold">
            {formatCurrency(financialData.totalAssets)}
          </p>
          <p className="text-xs text-slate-400 mt-1">From 6 asset categories</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Total Liabilities</p>
          <p className="text-xl font-bold">
            {formatCurrency(financialData.totalLiabilities)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            From 3 liability categories
          </p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Net Worth</p>
          <p className="text-xl font-bold">
            {formatCurrency(financialData.netWorth)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Total assets minus liabilities
          </p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 w-full mt-6">
        <h1 className="text-xl font-semibold text-gray-800 mb-6">
          Financial Overview
        </h1>

        <div className="space-y-3 mb-8 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-700">Key Findings</h2>
          {keyFindings.map((finding, index) => (
            <div key={index} className="flex items-start space-x-2">
              <p className="text-sm text-gray-600">
                <span className={`font-semibold ${finding.color}`}>
                  {finding.type}:
                </span>{" "}
                {finding.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Asset Distribution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            <div className="space-y-1">
              {assetData.map((item, index) => (
                <DistributionItem
                  key={index}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>

            <div className="space-y-1">
              {assetDataRight.map((item, index) => (
                <DistributionItem
                  key={index}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Liability Distribution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            <div className="space-y-1">
              {liabilityData.map((item, index) => (
                <DistributionItem
                  key={index}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>

            <div className="space-y-1">
              {liabilityDataRight.map((item, index) => (
                <DistributionItem
                  key={index}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = (): JSX.Element | null => {
    switch (activeTab) {
      case "all":
        return AllDocumentsUI;
      case "financial":
        return (
          <div className="p-4 mt-4 text-gray-600 border rounded-xl">
            Nội dung chi tiết cho tab **Financial** sẽ được hiển thị ở đây.
          </div>
        );
      case "bank":
        return (
          <div className="p-4 mt-4 text-gray-600 border rounded-xl">
            Nội dung chi tiết cho tab **Bank Statements** sẽ được hiển thị ở
            đây.
          </div>
        );
      case "other":
        return (
          <div className="p-4 mt-4 text-gray-600 border rounded-xl">
            Nội dung chi tiết cho tab **Other** documents sẽ được hiển thị ở
            đây.
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold">Financial Analysis</h2>
          <p className="text-sm text-slate-500">
            Comprehensive analysis of all financial documents
          </p>
        </div>
        <Button variant="primary">Export Analysis</Button>
      </div>

      <div className="flex gap-2 border-b border-slate-200">
        {tabOptions.map((tab) => (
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

      <div>{renderContent()}</div>

      <DocumentReconciliationUI />
    </div>
  );
};

export default Financial;
