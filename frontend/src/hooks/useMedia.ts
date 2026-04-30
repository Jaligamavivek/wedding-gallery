import { useState, useEffect, useCallback } from "react";
import { MediaItem } from "../types/media";
import { fetchMedia, uploadMedia as apiUpload, deleteMedia as apiDelete } from "../api/mediaApi";

export function useMedia() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchMedia();
      setItems(data);
    } catch {
      setError("Failed to load media");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const uploadFile = useCallback(
    async (file: File, onProgress?: (pct: number) => void): Promise<MediaItem> => {
      const item = await apiUpload(file, onProgress);
      setItems((prev) => [item, ...prev]);
      return item;
    },
    []
  );

  const deleteItem = useCallback(async (id: string) => {
    await apiDelete(id);
    setItems((prev) => prev.filter((i) => i._id !== id));
  }, []);

  return { items, isLoading, error, refetch: load, uploadFile, deleteItem };
}
