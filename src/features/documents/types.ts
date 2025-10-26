export enum DocumentType {
  Financial = "Financial",
  BankStatements = "BankStatements",
  Other = "Other",
}

export type DocumentUploadResponse = {
  fileName: string;
  fileExtension: string;
  type: DocumentType;
  mimeType: string | null;
  key: string;
  caseId: string | null;
  uploadedBy: string;
  size: number;
  status: string;
  _id?: string;
  createdAt: string;
  updatedAt: string;
  __v?: number;
  id: string;
};
