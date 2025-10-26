import type { FormEvent } from "react";
import { useState } from "react";
import { login } from "../authSlice";
import { selectAuthError, selectAuthStatus } from "../authSelectors";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";

const ADMIN_EMAIL_PLACEHOLDER = "admin@example.com";

export function LoginForm() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const error = useAppSelector(selectAuthError);
  const [email, setEmail] = useState(ADMIN_EMAIL_PLACEHOLDER);
  const [password, setPassword] = useState("demo123");

  const isLoading = status === "loading";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email address
          </label>
          <input
            className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="space-y-1">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        ) : null}

        <button
          className="flex w-full items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Authenticating..." : "Sign in"}
        </button>
      </form>

      <p className="mt-8 text-xs text-slate-500">
        Demo: use password{" "}
        <span className="font-semibold text-slate-700">demo123</span> to sign
        in.
      </p>
    </div>
  );
}
