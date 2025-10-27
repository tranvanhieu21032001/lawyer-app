import { useEffect, useState } from "react";
import { validateEmail, validatePhone, validateRequired } from "../../utils/validators";
import { Button } from "../button/Button";

interface ClientData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (client: ClientData) => Promise<void>;
  onUpdate?: (client: ClientData) => Promise<void>;
  clientToEdit?: ClientData | null;
}

export function AddClientModal({
  open,
  onClose,
  onAdd,
  onUpdate,
  clientToEdit,
}: AddClientModalProps) {
  const [form, setForm] = useState<ClientData>({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      if (clientToEdit) {
        setForm(clientToEdit);
      } else {
        setForm({
          name: "",
          email: "",
          phone: "",
          address: "",
        });
      }
      setErrors({});
      setSubmitting(false);
    }
  }, [open, clientToEdit]);

  if (!open) return null;

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};
    const nameError = validateRequired(form.name, "Client name");
    const emailError = validateEmail(form.email);
    const phoneError = validatePhone(form.phone);
    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;
    if (phoneError) newErrors.phone = phoneError;
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setSubmitting(true);
      setErrors({});
      const payload = {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      };

      if (clientToEdit && onUpdate) {
        await onUpdate(payload);
      } else {
        await onAdd(payload);
      }

      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to save client.";
      setErrors({ submit: message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-slate-600"
        >
          ✕
        </button>

        {/* Header */}
        <h2 className="text-lg font-semibold text-slate-900 mb-1">
          {clientToEdit ? "Edit Client" : "Add New Client"}
        </h2>
        <p className="text-sm text-slate-500 mb-4">
          {clientToEdit
            ? "Update the client’s information."
            : "Enter the client’s information to create a new client profile."}
        </p>

        {/* Form fields */}
        <div className="space-y-3">
          {/* Name */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Client name<span className="ml-1 text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Client name"
              className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:outline-none ${errors.name
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-300 focus:ring-blue-500"
                }`}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-slate-700">
              Email<span className="ml-1 text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email address"
              className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:outline-none ${errors.email
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-300 focus:ring-blue-500"
                }`}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm font-medium text-slate-700">Phone</label>
            <input
              type="text"
              placeholder="Phone number"
              className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:outline-none ${errors.phone
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-300 focus:ring-blue-500"
                }`}              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            {errors.phone && (
              <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
            )}

          </div>

          {/* Address */}
          <div>
            <label className="text-sm font-medium text-slate-700">Address</label>
            <input
              type="text"
              placeholder="Address"
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
        </div>

        {/* Submit error */}
        {errors.submit && (
          <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {errors.submit}
          </p>
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-2">
          <Button onClick={onClose}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            isLoading={isSubmitting}
            variant="primary"
          >
            {clientToEdit ? "Update Client" : "Add Client"}
          </Button>
        </div>
      </div>
    </div>
  );
}
