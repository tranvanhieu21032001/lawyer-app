import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QuickUploadCard } from "../../components/upload/QuickUploadCard";
import { commitCreateCase } from "../../features/cases/mutations/createCaseMutation";
import {
  CASE_STATUS_OPTIONS,
  caseStatusLabels,
  type CaseStatusValue,
} from "../../features/cases/status";
import {
  DocumentType,
  type DocumentUploadResponse,
} from "../../features/documents/types";

const todayIsoDate = () => new Date().toISOString().slice(0, 10);

export function CreateCasePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"details" | "upload">("details");
  const [status, setStatus] = useState<CaseStatusValue>("Pending");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [clientName, setClientName] = useState("");
  const [opposingParty, setOpposingParty] = useState("");
  const [filingDate, setFilingDate] = useState(todayIsoDate());
  const [jurisdiction, setJurisdiction] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setSubmitting] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState<
    DocumentUploadResponse[]
  >([]);

  const documentIds = useMemo(
    () => Array.from(new Set(uploadedDocuments.map((doc) => doc.id))),
    [uploadedDocuments]
  );

  const financialDocuments = useMemo(
    () =>
      uploadedDocuments.filter((doc) => doc.type === DocumentType.Financial),
    [uploadedDocuments]
  );

  const supportingDocuments = useMemo(
    () =>
      uploadedDocuments.filter(
        (doc) => doc.type === DocumentType.BankStatements
      ),
    [uploadedDocuments]
  );

  const handleDocumentUpload = (document: DocumentUploadResponse) => {
    setUploadedDocuments((previous) => {
      const next = previous.filter((entry) => entry.id !== document.id);
      return [...next, document];
    });
  };

  const isDetailsValid = useMemo(() => {
    return (
      Boolean(name.trim()) &&
      Boolean(clientName.trim()) &&
      Boolean(opposingParty.trim()) &&
      Boolean(filingDate.trim()) &&
      Boolean(jurisdiction.trim())
    );
  }, [name, clientName, opposingParty, filingDate, jurisdiction]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isDetailsValid) {
      setError("Please complete all required fields before saving.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      await commitCreateCase(
        {
          name: name.trim(),
          caseCode: number.trim(),
          clientName: clientName.trim(),
          opposingParty: opposingParty.trim(),
          filingDate,
          jurisdiction: jurisdiction.trim(),
          status,
          notes: notes.trim() || undefined,
          documentIds: documentIds.length ? documentIds : undefined,
        },
        ""
      );

      navigate("/cases", { replace: true });
    } catch (submissionError) {
      const message =
        submissionError instanceof Error
          ? submissionError.message
          : "Failed to create case.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Create New Case
          </h1>
          <p className="text-sm text-slate-500">
            Provide the core case details and upload supporting documents.
          </p>
        </div>
        <button
          className="text-sm font-medium text-slate-500 hover:text-slate-700"
          type="button"
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
      </div>

      <div className="flex space-x-4 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("details")}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === "details"
              ? "border-b-2 border-blue-600 bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
          }`}
          type="button"
        >
          Case Details
        </button>
        <button
          onClick={() => setActiveTab("upload")}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === "upload"
              ? "border-b-2 border-blue-600 bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
          }`}
          type="button"
        >
          Upload Documents
        </button>
      </div>

      {activeTab === "details" ? (
        <form
          className="space-y-6 rounded-xl bg-white p-6 shadow"
          onSubmit={handleSubmit}
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Basic Information
            </h2>
            <p className="text-sm text-slate-500">
              Required fields are marked with an asterisk.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Case Name<span className="text-red-500">*</span>
              <input
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="e.g., Smith v. Smith"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Case Number
              <input
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Optional case number"
                value={number}
                onChange={(event) => setNumber(event.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Client Name<span className="text-red-500">*</span>
              <input
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Full name of your client"
                value={clientName}
                onChange={(event) => setClientName(event.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Opposing Party<span className="text-red-500">*</span>
              <input
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Full name of opposing party"
                value={opposingParty}
                onChange={(event) => setOpposingParty(event.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Filing Date<span className="text-red-500">*</span>
              <input
                type="date"
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={filingDate}
                onChange={(event) => setFilingDate(event.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Jurisdiction<span className="text-red-500">*</span>
              <input
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="e.g., New York County Family Court"
                value={jurisdiction}
                onChange={(event) => setJurisdiction(event.target.value)}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              Status
              <select
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as CaseStatusValue)
                }
              >
                {CASE_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {caseStatusLabels[option]}
                  </option>
                ))}
              </select>
            </label>

            <label className="col-span-1 flex flex-col gap-1 text-sm font-medium text-slate-700 md:col-span-2">
              Case Notes
              <textarea
                className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                rows={4}
                placeholder="Any additional notes or context about this case"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </label>
          </div>

          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          ) : null}

          <div className="flex justify-end">
            <button
              className="flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving…" : "Save and Continue"}
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-xl bg-white p-6 shadow">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Upload Documents
            </h2>
            <p className="text-sm text-slate-500">
              Upload the Net Worth Statement and supporting financial documents.
            </p>
          </div>
          <div className="mt-8 space-y-8">
            <QuickUploadCard
              heading="Net Worth Statement"
              subheading="Upload the completed Net Worth Statement form (required)."
              documentType={DocumentType.Financial}
              multiple={false}
              onUploadSuccess={handleDocumentUpload}
              uploadedDocuments={financialDocuments}
            />
            <QuickUploadCard
              heading="Supporting Documents"
              subheading="Upload bank statements, investment accounts, mortgage statements, and other relevant files."
              documentType={DocumentType.BankStatements}
              onUploadSuccess={handleDocumentUpload}
              uploadedDocuments={supportingDocuments}
            />
          </div>
        </div>
      )}
    </div>
  );
}
