import type { FormEvent } from "react";
import { useState } from "react";
import { login } from "../authSlice";
import { selectAuthError, selectAuthStatus } from "../authSelectors";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import icEye from "../../../assets/icons/common/eyes.svg";
import { ReactSVG } from "react-svg";
import { validateEmail, validatePassword } from "../../../utils/validators";
import { Button } from "../../../components/button/Button";

const ADMIN_EMAIL_PLACEHOLDER = "admin@example.com";

export function LoginForm() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const error = useAppSelector(selectAuthError);
  const [email, setEmail] = useState(ADMIN_EMAIL_PLACEHOLDER);
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const isLoading = status === "loading";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailMsg = validateEmail(email, true);
    const passwordMsg = validatePassword(password, true);

    if (emailMsg || passwordMsg) {
      setEmailError(emailMsg);
      setPasswordError(passwordMsg);
      return;
    }

    setEmailError(null);
    setPasswordError(null);
    void dispatch(login({ email, password }));
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Lawyer Admin</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in to manage cases, client files, and internal documents.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email address<span className="ml-1 text-red-500">*</span>
          </label>
          <input
            className={`block w-full rounded-lg border px-3 py-2 text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-primary-100 ${
              emailError
                ? "border-red-400 focus:ring-red-100"
                : "border-slate-300 focus:border-primary-500"
            }`}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          {emailError && (
            <p className="text-sm text-red-600 mt-1">{emailError}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1 relative">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="password"
          >
            Password<span className="ml-1 text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              className={`block w-full rounded-lg border px-3 py-2 pr-10 text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-primary-100 ${
                passwordError
                  ? "border-red-400 focus:ring-red-100"
                  : "border-slate-300 focus:border-primary-500"
              }`}
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-2 flex items-center"
              tabIndex={-1}
            >
              <ReactSVG
                src={icEye}
                className={`h-5 w-5 transition ${
                  showPassword
                    ? "text-blue-500 opacity-100"
                    : "text-slate-500 opacity-60"
                } hover:opacity-100`}
              />
            </button>
          </div>
          {passwordError && (
            <p className="text-sm text-red-600 mt-1">{passwordError}</p>
          )}
        </div>

        {/* Server error */}
        {error && (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Submit button */}
        <Button type="submit" variant="primary" isLoading={isLoading} disabled={isLoading} className="w-full">Sign in</Button>
      </form>

      <p className="mt-8 text-xs text-slate-500">
        Demo: use password{" "}
        <span className="font-semibold text-slate-700">demo123</span> to sign in.
      </p>
    </div>
  );
}
