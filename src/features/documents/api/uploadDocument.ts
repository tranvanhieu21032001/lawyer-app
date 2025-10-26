import { DocumentType, type DocumentUploadResponse } from "../types";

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
const DOCUMENT_UPLOAD_ENDPOINT = `${API_BASE_URL}/documents/upload`;

type UploadDocumentParams = {
  file: File;
  type: DocumentType;
  accessToken?: string | null;
  signal?: AbortSignal;
};

export async function uploadDocument({
  file,
  type,
  accessToken,
  signal,
}: UploadDocumentParams): Promise<DocumentUploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);

  const response = await fetch(DOCUMENT_UPLOAD_ENDPOINT, {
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
    throw new Error(message ?? `Upload failed (${response.status})`);
  }

  const payload = (await response.json()) as DocumentUploadResponse;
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
    // If JSON parsing fails, ignore and fall back to status text.
  }

  return response.statusText || null;
}
