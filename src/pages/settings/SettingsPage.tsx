export function SettingsPage() {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-semibold text-slate-900">System settings</h3>
        <p className="text-sm text-slate-500">
          Adjust firm details, notifications, user permissions, and connected services.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900">Firm information</h4>
          <p className="mt-1 text-sm text-slate-500">
            Update your firm name, mailing address, and primary points of contact.
          </p>
          <button className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
            Edit details
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900">Roles & security</h4>
          <p className="mt-1 text-sm text-slate-500">
            Configure roles, access levels, and multi-factor authentication policies.
          </p>
          <button className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
            Manage permissions
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900">Notifications</h4>
          <p className="mt-1 text-sm text-slate-500">
            Set up email alerts and reminders tailored to each practice group.
          </p>
          <button className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
            Configure alerts
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900">Integrations</h4>
          <p className="mt-1 text-sm text-slate-500">
            Connect accounting tools, cloud storage, and external legal services.
          </p>
          <button className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
            Add integration
          </button>
        </div>
      </div>
    </div>
  );
}
