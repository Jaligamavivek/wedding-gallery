export type MediaCategory = "photo" | "video" | "document";

export interface MediaItemData {
  _id: string;
  name: string;
  mimeType: string;
  fileId: string;
  category: MediaCategory;
  uploadedAt: Date;
  thumbnailUrl: string;
  previewUrl: string;
}
