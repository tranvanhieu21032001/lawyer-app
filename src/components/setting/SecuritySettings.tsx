import { useState } from "react";
import { commitChangePassword } from "../../features/users/mutations/changePasswordMutation";
import icEye from "../../assets/icons/common/eyes.svg";
import { ReactSVG } from "react-svg";
import { validatePassword } from "../../utils/validators";
import { Button } from "../button/Button";

type FeedbackState =
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | null;

export function SecuritySettings() {
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<FeedbackState>(null);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setPasswords((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handlePasswordSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isChangingPassword) return;

    // --- Validate ---
    const currentError = validatePassword(passwords.current, true, "Current password");
    const newError = validatePassword(passwords.new, true, "New password");
    let confirmError = "";

    if (!passwords.confirm.trim()) {
      confirmError = "Confirm password is required.";
    } else if (passwords.confirm.trim() !== passwords.new.trim()) {
      confirmError = "Passwords do not match.";
    }

    if (currentError || newError || confirmError) {
      setErrors({
        current: currentError || "",
        new: newError || "",
        confirm: confirmError || "",
      });
      return;
    }

    setPasswordFeedback(null);

    try {
      setIsChangingPassword(true);

      const success = await commitChangePassword({
        currentPassword: passwords.current.trim(),
        newPassword: passwords.new.trim(),
      });

      if (!success) {
        throw new Error("Password update failed. Please try again.");
      }

      setPasswordFeedback({
        type: "success",
        message: "Password updated successfully.",
      });
      setPasswords({ current: "", new: "", confirm: "" });
      setErrors({ current: "", new: "", confirm: "" });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to update password.";
      setPasswordFeedback({
        type: "error",
        message,
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handle2FAToggle = () => {
    setIs2FAEnabled((prev) => !prev);
    alert(!is2FAEnabled ? "2FA enabled!" : "2FA disabled");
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
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Current Password<span className="ml-1 text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword.current ? "text" : "password"}
                name="current"
                value={passwords.current}
                onChange={handleChange}
                className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none ${
                  errors.current ? "border-red-400 focus:ring-red-400" : ""
                }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({
                    ...prev,
                    current: !prev.current,
                  }))
                }
                className="absolute right-2 top-2 text-slate-500"
              >
                <ReactSVG
                  src={icEye}
                  className={`h-5 w-5 ${
                    showPassword.current ? "text-blue-500 opacity-100"
                    : "text-slate-500 opacity-60"
                  }`}
                />
              </button>
            </div>
            {errors.current && (
              <p className="text-sm text-red-600 mt-1">{errors.current}</p>
            )}
          </div>

          {/* New + Confirm Password */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                New Password<span className="ml-1 text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword.new ? "text" : "password"}
                  name="new"
                  value={passwords.new}
                  onChange={handleChange}
                  className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none ${
                    errors.new ? "border-red-400 focus:ring-red-400" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      new: !prev.new,
                    }))
                  }
                  className="absolute right-2 top-2 text-slate-500"
                >
                  <ReactSVG
                    src={icEye}
                    className={`h-5 w-5 ${
                      showPassword.new ? "text-blue-500 opacity-100"
                    : "text-slate-500 opacity-60"
                    }`}
                  />
                </button>
              </div>
              {errors.new && (
                <p className="text-sm text-red-600 mt-1">{errors.new}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Confirm New Password<span className="ml-1 text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  name="confirm"
                  value={passwords.confirm}
                  onChange={handleChange}
                  className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none ${
                    errors.confirm ? "border-red-400 focus:ring-red-400" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      confirm: !prev.confirm,
                    }))
                  }
                  className="absolute right-2 top-2 text-slate-500"
                >
                  <ReactSVG
                    src={icEye}
                    className={`h-5 w-5 ${
                      showPassword.confirm ? "text-blue-500 opacity-100"
                    : "text-slate-500 opacity-60"
                    }`}
                  />
                </button>
              </div>
              {errors.confirm && (
                <p className="text-sm text-red-600 mt-1">{errors.confirm}</p>
              )}
            </div>
          </div>

          {/* Feedback */}
          {passwordFeedback && (
            <p
              className={`rounded-md border px-3 py-2 text-sm ${
                passwordFeedback.type === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-rose-200 bg-rose-50 text-rose-700"
              }`}
            >
              {passwordFeedback.message}
            </p>
          )}

          <Button type="submit" disabled={isChangingPassword} isLoading={isChangingPassword}>Change Password</Button>
        </form>
      </section>

      <hr />

      {/* 2FA Section */}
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
