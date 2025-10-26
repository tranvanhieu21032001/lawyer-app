const resolveApiBase = () => {
  const explicit = import.meta.env.VITE_API_ENDPOINT;
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  const graphqlEndpoint =
    import.meta.env.VITE_GRAPHQL_ENDPOINT ?? "http://localhost:3000/graphql";

  try {
    const url = new URL(graphqlEndpoint);
    url.pathname = "";
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    const trimmed = graphqlEndpoint.replace(/\/$/, "");
    return trimmed.endsWith("/graphql")
      ? trimmed.slice(0, -"/graphql".length)
      : trimmed;
  }
};

const API_BASE_URL = resolveApiBase();
const UPLOAD_AVATAR_ENDPOINT = `${API_BASE_URL}/documents/upload-avatar`;

export type UploadAvatarResponse = {
  key: string;
  url: string;
};

type UploadAvatarParams = {
  file: File;
  accessToken?: string | null;
  signal?: AbortSignal;
};

export async function uploadAvatar({
  file,
  accessToken,
  signal,
}: UploadAvatarParams): Promise<UploadAvatarResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(UPLOAD_AVATAR_ENDPOINT, {
    method: "POST",
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: formData,
    signal,
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message ?? `Avatar upload failed (${response.status})`);
  }

  const payload = (await response.json()) as UploadAvatarResponse;
  return payload;
}

async function extractErrorMessage(response: Response) {
  try {
    const data = await response.clone().json();
    if (typeof data?.message === "string") {
      return data.message;
    }
    if (Array.isArray(data?.errors) && typeof data.errors[0]?.message === "string") {
      return data.errors[0].message;
    }
  } catch {
    // Ignore JSON parse failures.
  }

  return response.statusText || null;
}
