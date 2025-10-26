import { useEffect, useRef, useState } from "react";
import { ReactSVG } from "react-svg";
import icUpload from "../../assets/icons/common/upload.svg";
import { useAppSelector } from "../../app/hooks";
import { selectAccessToken } from "../../features/auth/authSelectors";
import { uploadDocument } from "../../features/documents/api/uploadDocument";
import {
  DocumentType,
  type DocumentUploadResponse,
} from "../../features/documents/types";

type UploadItem = {
  clientId: string;
  fileName: string;
  size: number;
  status: "uploading" | "success" | "error";
  error?: string;
  document?: DocumentUploadResponse;
};

type QuickUploadCardProps = {
  documentType?: DocumentType;
  onUploadSuccess?: (document: DocumentUploadResponse) => void;
  heading?: string;
  subheading?: string;
  multiple?: boolean;
  uploadedDocuments?: DocumentUploadResponse[];
};

const formatFileSize = (bytes: number) => {
  if (Number.isNaN(bytes)) {
    return "—";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export function QuickUploadCard({
  documentType = DocumentType.Other,
  onUploadSuccess,
  heading = "Quick Upload",
  subheading = "Start a new analysis by uploading documents",
  multiple = true,
  uploadedDocuments,
}: QuickUploadCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const accessToken = useAppSelector(selectAccessToken);
  const [isDragActive, setIsDragActive] = useState(false);
  const [items, setItems] = useState<UploadItem[]>([]);

  useEffect(() => {
    if (uploadedDocuments === undefined) {
      return;
    }

    setItems((previous) => {
      const uploading = previous.filter(
        (entry) => entry.status !== "success" || !entry.document
      );

      const completed = uploadedDocuments.map<UploadItem>((document) => {
        const existing = previous.find(
          (entry) => entry.document?.id === document.id
        );

        if (existing) {
          if (
            existing.document === document &&
            existing.fileName === document.fileName &&
            existing.size === document.size &&
            existing.status === "success"
          ) {
            return existing;
          }

          return {
            ...existing,
            fileName: document.fileName,
            size: document.size,
            status: "success" as const,
            document,
          };
        }

        return {
          clientId: document.id,
          fileName: document.fileName,
          size: document.size,
          status: "success" as const,
          document,
        };
      });

      const next = [...completed, ...uploading];

      if (
        next.length === previous.length &&
        next.every((entry, index) => entry === previous[index])
      ) {
        return previous;
      }

      return next;
    });
  }, [uploadedDocuments]);

  const triggerUpload = (file: File) => {
    const clientId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const item: UploadItem = {
      clientId,
      fileName: file.name,
      size: file.size,
      status: "uploading",
    };
    setItems((previous) => [item, ...previous]);

    uploadDocument({
      file,
      type: documentType,
      accessToken,
    })
      .then((document) => {
        setItems((previous) =>
          previous.map((entry) => {
            if (entry.clientId !== clientId) {
              return entry;
            }

            return {
              ...entry,
              status: "success",
              document,
            };
          })
        );
        onUploadSuccess?.(document);
      })
      .catch((error) => {
        const message =
          error instanceof Error
            ? error.message
            : "Upload failed. Please try again.";

        setItems((previous) =>
          previous.map((entry) =>
            entry.clientId === clientId
              ? { ...entry, status: "error", error: message }
              : entry
          )
        );
      });
  };

  const handleFiles = (files: FileList | File[]) => {
    const list = Array.from(files);
    list.forEach(triggerUpload);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) {
      return;
    }
    handleFiles(event.target.files);
    event.target.value = "";
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(false);
    handleFiles(event.dataTransfer.files);
    event.dataTransfer.clearData();
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h4 className="text-base font-semibold text-slate-900">{heading}</h4>
      <p className="text-sm text-slate-500">{subheading}</p>

      <div
        className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition ${
          isDragActive
            ? "border-blue-300 bg-blue-50"
            : "border-slate-300 hover:border-blue-200 hover:bg-slate-50"
        }`}
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          multiple={multiple}
          ref={fileInputRef}
          onChange={handleFileSelect}
          className="hidden"
          accept=".pdf,.xls,.xlsx,.csv,image/*"
        />
        <ReactSVG
          src={icUpload}
          beforeInjection={(svg) => {
            svg.setAttribute("width", "40px");
            svg.setAttribute("height", "40px");
          }}
        />
        <p className="mt-3 text-sm font-medium text-slate-700">
          Drag files here or click to upload
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Support for PDF, Excel, CSV, and image files
        </p>
      </div>

      {items.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {items.map((item) => (
            <li
              key={item.clientId}
              className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-800">
                  {item.fileName}
                </p>
                <p className="text-xs text-slate-500">
                  {formatFileSize(item.size)}
                  {item.status === "error" && item.error
                    ? ` • ${item.error}`
                    : null}
                </p>
              </div>
              <span
                className={`shrink-0 text-xs font-medium ${
                  item.status === "success"
                    ? "text-green-600"
                    : item.status === "error"
                    ? "text-rose-600"
                    : "text-blue-600"
                }`}
              >
                {item.status === "success"
                  ? "Uploaded"
                  : item.status === "error"
                  ? "Failed"
                  : "Uploading…"}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
