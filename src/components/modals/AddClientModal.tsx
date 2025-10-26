import { useEffect, useState } from "react";

interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (client: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => Promise<void>;
}

export function AddClientModal({ open, onClose, onAdd }: AddClientModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  useEffect(() => {
    if (!open) {
      resetForm();
      setSubmitting(false);
      setError(null);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async () => {
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName) {
      setError("Please enter the client name.");
      return;
    }

    if (!trimmedEmail) {
      setError("Please enter the client email.");
      return;
    }

    const emailPattern =
      // eslint-disable-next-line no-useless-escape
      /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await onAdd({
        ...form,
        name: trimmedName,
        email: trimmedEmail
      });
      resetForm();
      onClose();
    } catch (submissionError) {
      const message =
        submissionError instanceof Error
          ? submissionError.message
          : "Failed to create client";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-slate-600"
        >
          X
        </button>

        {/* Header */}
        <h2 className="text-lg font-semibold text-slate-900 mb-1">
          Add New Client
        </h2>
        <p className="text-sm text-slate-500 mb-4">
          Enter the client’s information to create a new client profile.
        </p>

        {/* Form fields */}
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-slate-700">Name</label>
            <input
              type="text"
              placeholder="Full name"
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none outline-none"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              placeholder="Email address"
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none outline-none"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Phone</label>
            <input
              type="text"
              placeholder="Phone number"
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none outline-none"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Address</label>
            <input
              type="text"
              placeholder="Address"
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none outline-none"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
        </div>

        {error ? (
          <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        ) : null}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-md border hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm rounded-md bg-slate-900 text-white hover:bg-slate-800"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add Client"}
          </button>
        </div>
      </div>
    </div>
  );
}
