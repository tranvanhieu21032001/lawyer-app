import { useState } from "react";

export function SecuritySettings() {
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswords({ ...passwords, [name]: value });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      alert("New passwords do not match!");
      return;
    }
    console.log("Password changed:", passwords);
    alert("Password changed successfully!");
  };

  const handle2FAToggle = () => {
    setIs2FAEnabled(!is2FAEnabled);
    alert(is2FAEnabled ? "2FA disabled" : "2FA enabled!");
  };

  const handleAPIKeys = () => {
    alert("Redirecting to API Key management...");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Security Settings
        </h2>
        <p className="text-sm text-slate-500">
          Manage your account security and authentication methods
        </p>
      </div>

      {/* Password Section */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-4">Password</h3>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Current Password
            </label>
            <input
              type="password"
              name="current"
              value={passwords.current}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                name="new"
                value={passwords.new}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                name="confirm"
                value={passwords.confirm}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium hover:bg-slate-50"
          >
            Change Password
          </button>
        </form>
      </section>

      <hr />

      {/* Two-Factor Authentication */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-2">
          Two-Factor Authentication
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-800">
              Two-Factor Authentication
            </p>
            <p className="text-sm text-slate-500">
              Add an extra layer of security to your account
            </p>
          </div>
          <button
            type="button"
            onClick={handle2FAToggle}
            className="flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium hover:bg-slate-50"
          >
            {is2FAEnabled ? "Disable 2FA" : "Enable 2FA"}
          </button>
        </div>
      </section>

      <hr />

      {/* API Keys */}
      <section>
        <h3 className="font-semibold text-slate-800 mb-2">API Keys</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-800">API Access</p>
            <p className="text-sm text-slate-500">
              Manage API keys for external integrations
            </p>
          </div>
          <button
            type="button"
            onClick={handleAPIKeys}
            className="flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium hover:bg-slate-50"
          >
            Manage API Keys
          </button>
        </div>
      </section>
    </div>
  );
}
