import { useMemo, useState, type JSX } from "react";
import { useParams } from "react-router-dom";
import { graphql, useLazyLoadQuery } from "react-relay";
import Overview from "../../components/cases/Overview";
import { Button } from "../../components/button/Button";
import Document from "../../components/cases/Document";
import Financial from "../../components/cases/Financial";
import FlaggedIssues from "../../components/cases/FlaggedIssues";
import AuditTrail from "../../components/cases/AuditTrail";
import type { CaseDetailsQuery } from "../../__generated__/CaseDetailsQuery.graphql";

const CASE_DETAILS_QUERY = graphql`
  query CaseDetailsQuery($id: ID!) {
    node(id: $id) {
      ... on Case {
        __typename
        id
        caseCode
        createdAt
        filingDate
        jurisdiction
        name
        notes
        opposingParty
        status
        updatedAt
        client {
          id
          name
          email
          phone
          address
          status
          createdAt
          updatedAt
        }
        documents {
          id
          fileName
          fileExtension
          type
          status
          size
          mimeType
          key
          uploadedBy {
            id
            firstName
            lastName
          }
          caseId
          createdAt
          updatedAt
        }
      }
    }
  }
`;

type CaseDetailsData = Extract<
  CaseDetailsQuery["response"]["node"],
  { readonly __typename: "Case" }
>;

const formatDate = (value?: string | null) => {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleString();
};

type CaseTabId =
  | "overview"
  | "documents"
  | "financialAnalysis"
  | "flaggedIssues"
  | "auditTrail";

const CaseDetails = () => {
  const { caseId } = useParams<{ caseId: string }>();
  const [activeTab, setActiveTab] = useState<CaseTabId>("overview");
  if (!caseId) {
    return (
      <div className="p-6 text-sm text-rose-600">Missing case identifier.</div>
    );
  }

  const data = useLazyLoadQuery<CaseDetailsQuery>(
    CASE_DETAILS_QUERY,
    { id: caseId },
    {
      fetchPolicy: "store-and-network",
    }
  );

  const caseInfo: CaseDetailsData | null = useMemo(() => {
    if (!data?.node || data.node.__typename !== "Case") {
      return null;
    }
    return data.node;
  }, [data]);

  const documents = useMemo(
    () =>
      caseInfo?.documents
        ?.filter((doc): doc is NonNullable<typeof doc> => Boolean(doc))
        .map((doc) => ({
          id: doc.id,
          fileName: doc.fileName,
          type: doc.type,
          status: doc.status,
          size: doc.size,
          createdAt: doc.createdAt,
        })) ?? [],
    [caseInfo?.documents]
  );

  const tabs: Array<{ id: CaseTabId; label: string }> = [
    { id: "overview", label: "Overview" },
    { id: "documents", label: "Documents" },
    { id: "financialAnalysis", label: "Financial Analysis" },
    { id: "flaggedIssues", label: "Flagged Issues" },
    { id: "auditTrail", label: "Audit Trail" },
  ];

  const renderContent = (): JSX.Element | null => {
    switch (activeTab) {
      case "overview":
        return caseInfo ? (
          <Overview caseInfo={caseInfo} documentsCount={documents.length} />
        ) : null;
      case "documents":
        return <Document documents={documents} />;
      case "financialAnalysis":
        return <Financial />;
      case "flaggedIssues":
        return <FlaggedIssues />;
      case "auditTrail":
        return <AuditTrail />;
      default:
        return null;
    }
  };

  if (!caseInfo) {
    return <div>Case not found</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="bg-white p-6 rounded-2xl shadow-sm flex justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {caseInfo.name}
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full uppercase tracking-wide">
              {caseInfo.status ?? "Unknown"}
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Case Code: {caseInfo.caseCode ?? "—"} • Created:{" "}
            {formatDate(caseInfo.createdAt)}
          </p>
          <p className="text-xs text-slate-400">
            Filing Date: {formatDate(caseInfo.filingDate)} • Updated:{" "}
            {formatDate(caseInfo.updatedAt)}
          </p>
          {caseInfo.client ? (
            <p className="mt-2 text-sm text-slate-600">
              Client:{" "}
              <span className="font-medium">{caseInfo.client.name}</span>{" "}
              {caseInfo.client.email ? `• ${caseInfo.client.email}` : null}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-2 justify-end">
          <Button variant="default">Print</Button>
          <Button variant="default">Share</Button>
          <Button variant="primary">Export Resport</Button>
        </div>
      </section>

      {/* Tabs */}
      <div>
        <div className="flex gap-2 border-b border-slate-200  mb-4">
          {tabs.map((tab) => (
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

        <div className="">{renderContent()}</div>
      </div>
    </div>
  );
};

export default CaseDetails;
