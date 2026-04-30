import { MediaItem, MediaCategory } from "../types/media";

export function filterBySearch(items: MediaItem[], query: string): MediaItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) => item.name.toLowerCase().includes(q));
}

export function filterByCategory(items: MediaItem[], category: MediaCategory | "all"): MediaItem[] {
  if (category === "all") return items;
  return items.filter((item) => item.category === category);
}

export function combineFilters(
  items: MediaItem[],
  query: string,
  category: MediaCategory | "all"
): MediaItem[] {
  return filterByCategory(filterBySearch(items, query), category);
}
