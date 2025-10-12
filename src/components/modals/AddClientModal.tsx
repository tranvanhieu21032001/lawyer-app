import { useState } from "react";

interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (client: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => void;
}

export function AddClientModal({ open, onClose, onAdd }: AddClientModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  if (!open) return null;

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    onAdd(form);
    onClose();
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
          >
            Add Client
          </button>
        </div>
      </div>
    </div>
  );
}
