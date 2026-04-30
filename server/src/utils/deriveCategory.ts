import { MediaCategory } from "../types";

export function deriveCategory(mimeType: string): MediaCategory {
  if (mimeType.startsWith("image/")) return "photo";
  if (mimeType.startsWith("video/")) return "video";
  return "document";
}
