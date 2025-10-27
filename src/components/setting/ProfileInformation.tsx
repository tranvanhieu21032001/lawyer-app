import { useEffect, useRef, useState } from "react";
import { graphql, useLazyLoadQuery } from "react-relay";
import type { ProfileInformationQuery } from "../../__generated__/ProfileInformationQuery.graphql";
import { commitUpdateProfile } from "../../features/users/mutations/updateProfileMutation";
import { uploadAvatar } from "../../features/documents/api/uploadAvatar";
import { useAppSelector } from "../../app/hooks";
import { selectAccessToken } from "../../features/auth/authSelectors";
import { Button } from "../button/Button";
import { validateEmail } from "../../utils/validators";

const PROFILE_INFORMATION_QUERY = graphql`
  query ProfileInformationQuery {
    me {
      id
      avatarUrl
      bio
      email
      firstName
      jobTitle
      lastName
    }
  }
`;

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  bio: string;
  avatarUrl: string;
};

type FeedbackState =
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | null;

export function ProfileInformation() {
  const data = useLazyLoadQuery<ProfileInformationQuery>(
    PROFILE_INFORMATION_QUERY,
    {},
    { fetchPolicy: "store-and-network" }
  );

  const user = data.me;
  const accessToken = useAppSelector(selectAccessToken);

  const [form, setForm] = useState<FormState>({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
    jobTitle: user?.jobTitle ?? "",
    bio: user?.bio ?? "",
    avatarUrl: user?.avatarUrl ?? "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) {
      return;
    }
    setForm({
      firstName: user.firstName ?? "",
      lastName: user.lastName ?? "",
      email: user.email ?? "",
      jobTitle: user.jobTitle ?? "",
      bio: user.bio ?? "",
      avatarUrl: user.avatarUrl ?? "",
    });
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "email") {
      const msg = validateEmail(value, true);
      setEmailError(msg);
    }
  };

  const handleAvatarButtonClick = () => {
    if (!isUploadingAvatar) fileInputRef.current?.click();
  };

  const handleAvatarFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    setFeedback(null);

    try {
      const { url } = await uploadAvatar({ file, accessToken });
      const updated = await commitUpdateProfile({ avatarUrl: url });

      if (!updated) throw new Error("No user returned from updateProfile");

      setForm({
        firstName: updated.firstName ?? "",
        lastName: updated.lastName ?? "",
        email: updated.email ?? "",
        jobTitle: updated.jobTitle ?? "",
        bio: updated.bio ?? "",
        avatarUrl: updated.avatarUrl ?? url ?? "",
      });
      setFeedback({ type: "success", message: "Avatar updated successfully." });
    } catch (error) {
      console.error("Failed to upload avatar", error);
      const message =
        error instanceof Error
          ? error.message
          : "Could not upload avatar right now.";
      setFeedback({ type: "error", message });
    } finally {
      setIsUploadingAvatar(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    const emailMsg = validateEmail(form.email, true);
    setEmailError(emailMsg);

    if (emailMsg) {
      setFeedback({ type: "error", message: emailMsg });
      return;
    }

    setIsSaving(true);
    setFeedback(null);

    try {
      const updated = await commitUpdateProfile({
        firstName: form.firstName.trim() || null,
        lastName: form.lastName.trim() || null,
        email: form.email.trim(),
        jobTitle: form.jobTitle.trim() || null,
        bio: form.bio.trim() || null,
        avatarUrl: form.avatarUrl || null,
      });

      if (!updated) throw new Error("No user returned from updateProfile");

      setForm({
        firstName: updated.firstName ?? "",
        lastName: updated.lastName ?? "",
        email: updated.email ?? "",
        jobTitle: updated.jobTitle ?? "",
        bio: updated.bio ?? "",
        avatarUrl: updated.avatarUrl ?? "",
      });
      setFeedback({ type: "success", message: "Profile updated successfully." });
    } catch (error) {
      console.error("Failed to update profile", error);
      setFeedback({
        type: "error",
        message: "Unable to save changes right now. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm p-6 max-w-4xl mx-auto"
    >
      <div className="border-b pb-4 mb-6">
        <h2 className="text-xl font-semibold text-slate-900">
          Profile Information
        </h2>
        <p className="text-sm text-slate-500">
          Update your personal information and profile settings.
        </p>
      </div>

      <div className="flex gap-6 items-start">
        {/* Avatar Section */}
        <div className="flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
            {form.avatarUrl ? (
              <img
                src={form.avatarUrl}
                alt="Profile avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5Z" />
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              </svg>
            )}
          </div>
          <button
            type="button"
            onClick={handleAvatarButtonClick}
            className="px-3 py-1.5 border rounded-md text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isUploadingAvatar}
          >
            {isUploadingAvatar ? "Uploading…" : "Change Avatar"}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarFileChange}
          />
        </div>

        {/* Info Fields */}
        <div className="flex-1 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none ${
                emailError ? "ring-red-400 focus:ring-red-400" : ""
              }`}
            />
            {emailError && (
              <p className="text-sm text-red-600 mt-1">{emailError}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Job Title
            </label>
            <input
              type="text"
              name="jobTitle"
              value={form.jobTitle}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Bio
            </label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
            <p className="text-xs text-slate-500 mt-1">
              This will be displayed on your profile.
            </p>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`mt-6 rounded-md border px-3 py-2 text-sm ${
            feedback.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div className="flex justify-end mt-8">
        <Button
          type="submit"
          variant="primary"
          isLoading={isSaving}
          className="px-6"
          disabled={isSaving}
        >
          Save Changes
        </Button>
      </div>
    </form>
  );
}
