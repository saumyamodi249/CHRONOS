import type { HistoricalItem } from "../types";

/** In-memory cache so detail pages can open instantly for items already fetched. */
const cache = new Map<string, HistoricalItem>();

export function cacheItems(items: HistoricalItem[]): HistoricalItem[] {
  items.forEach((i) => cache.set(i.id, i));
  return items;
}
export const getCachedItem = (id: string) => cache.get(id);
