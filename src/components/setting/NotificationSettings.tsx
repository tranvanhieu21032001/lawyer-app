import { useState } from "react";

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    browserNotifications: true,
    caseUpdates: true,
    documentUploads: true,
    issuesDetected: true,
    systemUpdates: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saved notification settings:", settings);
    alert("Notification preferences saved!");
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-2xl shadow-sm p-6 max-w-4xl mx-auto"
    >
      <div className="border-b pb-4 mb-6">
        <h2 className="text-xl font-semibold text-slate-900">
          Notification Settings
        </h2>
        <p className="text-sm text-slate-500">
          Configure how and when you receive notifications.
        </p>
      </div>

      {/* Notification Channels */}
      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-slate-800">
          Notification Channels
        </h3>

        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <p className="font-medium text-sm text-slate-800">
              Email Notifications
            </p>
            <p className="text-sm text-slate-500">
              Receive notifications via email
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("emailNotifications")}
            className={`relative w-10 h-5 rounded-full transition-colors ${
              settings.emailNotifications ? "bg-blue-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-4 w-4 bg-white rounded-full transition-transform ${
                settings.emailNotifications ? "translate-x-5" : ""
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-sm text-slate-800">
              Browser Notifications
            </p>
            <p className="text-sm text-slate-500">
              Receive notifications in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("browserNotifications")}
            className={`relative w-10 h-5 rounded-full transition-colors ${
              settings.browserNotifications ? "bg-blue-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-4 w-4 bg-white rounded-full transition-transform ${
                settings.browserNotifications ? "translate-x-5" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <hr className="my-6" />

      {/* Notification Types */}
      <div className="space-y-4">
        <h3 className="font-semibold text-slate-800">Notification Types</h3>

        {[
          {
            key: "caseUpdates",
            title: "Case Updates",
            desc: "Notifications about case status changes",
          },
          {
            key: "documentUploads",
            title: "Document Uploads",
            desc: "Notifications when new documents are uploaded",
          },
          {
            key: "issuesDetected",
            title: "Issues Detected",
            desc: "Notifications when issues are detected in cases",
          },
          {
            key: "systemUpdates",
            title: "System Updates",
            desc: "Notifications about system updates and maintenance",
          },
        ].map(({ key, title, desc }) => (
          <div
            key={key}
            className="flex items-center justify-between border-b last:border-none pb-3 last:pb-0"
          >
            <div>
              <p className="font-medium text-sm text-slate-800">{title}</p>
              <p className="text-sm text-slate-500">{desc}</p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle(key as keyof typeof settings)}
              className={`relative w-10 h-5 rounded-full transition-colors ${
                settings[key as keyof typeof settings]
                  ? "bg-blue-500"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-4 w-4 bg-white rounded-full transition-transform ${
                  settings[key as keyof typeof settings] ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-8">
        <button
          type="submit"
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md text-sm font-medium hover:bg-slate-800"
        >
          Save Preferences
        </button>
      </div>
    </form>
  );
}
