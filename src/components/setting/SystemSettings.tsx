import { useState } from "react";

export function SystemSettings() {
  const [settings, setSettings] = useState({
    automaticAnalysis: true,
    deepAnalysis: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-xl font-semibold text-slate-900">System Settings</h2>
        <p className="text-sm text-slate-500">
          Configure system-wide settings and preferences
        </p>
      </div>

      {/* Data Management */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-3">Data Management</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Document Storage</p>
              <p className="text-sm text-slate-500">
                Configure where documents are stored
              </p>
            </div>
            <select className="border rounded-md px-3 py-2 text-sm">
              <option>Cloud Storage</option>
              <option>Local Storage</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Data Retention</p>
              <p className="text-sm text-slate-500">
                Set how long data is retained
              </p>
            </div>
            <select className="border rounded-md px-3 py-2 text-sm">
              <option>7 Years</option>
              <option>3 Years</option>
              <option>1 Year</option>
            </select>
          </div>
        </div>
      </section>

      <hr />

      {/* Analysis Settings */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-3">Analysis Settings</h3>

        <div className="space-y-4">
          {/* Automatic Analysis */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Automatic Analysis</p>
              <p className="text-sm text-slate-500">
                Automatically analyze documents when uploaded
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle("automaticAnalysis")}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                settings.automaticAnalysis ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-4 w-4 bg-white rounded-full transition-transform ${
                  settings.automaticAnalysis ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>

          {/* Deep Analysis */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Deep Analysis</p>
              <p className="text-sm text-slate-500">
                Perform more thorough analysis (slower)
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle("deepAnalysis")}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                settings.deepAnalysis ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-4 w-4 bg-white rounded-full transition-transform ${
                  settings.deepAnalysis ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>

          {/* Sensitivity */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Analysis Sensitivity</p>
              <p className="text-sm text-slate-500">
                Threshold for flagging potential issues
              </p>
            </div>
            <select className="border rounded-md px-3 py-2 text-sm">
              <option>Low</option>
              <option selected>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>
      </section>

      <hr />

      {/* Integrations */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-3">Integrations</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between border rounded-lg px-4 py-3">
            <div>
              <p className="font-medium text-slate-800">
                Document Management System
              </p>
              <p className="text-sm text-slate-500">
                Connect to external document storage
              </p>
            </div>
            <button className="text-sm border rounded-md px-3 py-1 hover:bg-slate-50">
              Configure
            </button>
          </div>

          <div className="flex items-center justify-between border rounded-lg px-4 py-3">
            <div>
              <p className="font-medium text-slate-800">Financial Data API</p>
              <p className="text-sm text-slate-500">
                Connect to financial data sources
              </p>
            </div>
            <button className="text-sm border rounded-md px-3 py-1 hover:bg-slate-50">
              Configure
            </button>
          </div>
        </div>
      </section>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <button className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-slate-800">
          Save Settings
        </button>
      </div>
    </div>
  );
}
