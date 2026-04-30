import axios from "axios";
import { MediaItem } from "../types/media";

const BASE = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : "/api";

export async function fetchMedia(): Promise<MediaItem[]> {
  const { data } = await axios.get<MediaItem[]>(`${BASE}/media`);
  return data;
}

export async function uploadMedia(
  file: File,
  onProgress?: (pct: number) => void
): Promise<MediaItem> {
  const form = new FormData();
  form.append("file", file);
  const { data } = await axios.post<MediaItem>(`${BASE}/upload`, form, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => {
      if (onProgress && e.total) onProgress(Math.round((e.loaded * 100) / e.total));
    },
  });
  return data;
}

export async function deleteMedia(id: string): Promise<void> {
  await axios.delete(`${BASE}/media/${id}`);
}
