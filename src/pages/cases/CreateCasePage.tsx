import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QuickUploadCard } from "../../components/upload/QuickUploadCard";

export function CreateCasePage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<"details" | "upload">("details");

    return (
        <div className="p-6 space-y-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold text-slate-900">Create New Case</h1>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200 flex space-x-4">
                <button
                    onClick={() => setActiveTab("details")}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === "details"
                        ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                        : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
                        }`}
                >
                    Case Details
                </button>
                <button
                    onClick={() => setActiveTab("upload")}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === "upload"
                        ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                        : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
                        }`}
                >
                    Upload Documents
                </button>
            </div>

            {/* Case Details Tab */}
            {activeTab === "details" && (
                <div className="bg-white rounded-xl shadow p-6 space-y-6">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">Basic Information</h2>
                        <p className="text-sm text-slate-500">
                            Enter the basic details for this divorce case
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Case Name
                            </label>
                            <input
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                placeholder="e.g., Smith v. Smith"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Case Number (optional)
                            </label>
                            <input
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                placeholder="e.g., CV-2023-12345"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Client Name
                            </label>
                            <input
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                placeholder="Full name of your client"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Opposing Party
                            </label>
                            <input
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                placeholder="Full name of opposing party"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Filing Date
                            </label>
                            <input
                                type="date"
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Jurisdiction
                            </label>
                            <input
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                placeholder="e.g., New York County Family Court"
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700">
                                Case Notes (optional)
                            </label>
                            <textarea
                                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                rows={4}
                                placeholder="Any additional notes or context about this case"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-slate-800">Save and Continue
                        </button>
                    </div>
                </div>
            )}

            {/* Upload Documents Tab */}
            {activeTab === "upload" && (
                <div className="bg-white rounded-xl shadow p-6">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">Upload Documents</h2>
                        <p className="text-sm text-slate-500">
                            Upload the Net Worth Statement and supporting financial documents
                        </p>
                    </div>
                    <div className="mt-8 space-y-3">
                        <h2 className="text-base font-semibold text-slate-900">Net Worth Statement</h2>
                        <p className="text-xs text-slate-500">
                            Upload the completed Net Worth Statement form (required)
                        </p>
                        <QuickUploadCard/>
                    </div>
                    <div className="mt-8 space-y-3">
                        <h2 className="text-base font-semibold text-slate-900">Supporting Documents</h2>
                        <p className="text-xs text-slate-500">
                            Upload bank statements, investment accounts, mortgage statements, etc.
                        </p>
                        <QuickUploadCard/>
                    </div>
                </div>
            )}
        </div>
    );
}
