export type MediaCategory = "photo" | "video" | "document";

export interface MediaItem {
  _id: string;
  name: string;
  mimeType: string;
  fileId: string;
  category: MediaCategory;
  uploadedAt: string;
  thumbnailUrl: string;
  previewUrl: string;
}
