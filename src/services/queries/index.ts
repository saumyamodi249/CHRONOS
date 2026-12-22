import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchWikipedia, fetchLoc, fetchMet, fetchEuropeana, fetchCommons } from "../sources";
import { getWikiSummary, getWikiExtract, getOnThisDay, geoSearchWikipedia } from "../api/wikipedia";
import { onThisDayToItem, wikiPageToItem } from "../adapters/articleAdapter";
import { lookupItem } from "../lookup";
import { cacheItems } from "../../lib/itemCache";
import type { LocFormat } from "../api/loc";
import { EUROPEANA_KEY } from "../api/europeana";

const DAY = 1000 * 60 * 60 * 24;

export const useWikiSummary = (title?: string) =>
  useQuery({ queryKey: ["wiki-summary", title], queryFn: () => getWikiSummary(title!), enabled: !!title, staleTime: DAY });

export const useWikiExtract = (title?: string) =>
  useQuery({ queryKey: ["wiki-extract", title], queryFn: () => getWikiExtract(title!), enabled: !!title, staleTime: DAY });

export const useOnThisDay = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  return useQuery({
    queryKey: ["on-this-day", month, day],
    queryFn: async () => {
      const events = await getOnThisDay(month, day);
      const items = events.filter((e) => e.pages?.length).map((e) => onThisDayToItem(e, month, day));
      const withImages = items.filter((i) => Boolean(i.imageUrl));
      return cacheItems(withImages.length >= 8 ? withImages : items);
    },
    staleTime: DAY,
  });
};

export const useWikiSearch = (q: string, limit = 12) =>
  useQuery({ queryKey: ["wiki-search", q, limit], queryFn: () => fetchWikipedia(q, limit), enabled: q.length > 1 });

export const useLocSearch = (o: { q: string; format?: LocFormat; page?: number; from?: number; to?: number; perPage?: number; enabled?: boolean }) =>
  useQuery({
    queryKey: ["loc", o.q, o.format, o.page, o.from, o.to, o.perPage],
    queryFn: () => fetchLoc(o),
    enabled: (o.enabled ?? true) && o.q.length > 1,
    placeholderData: keepPreviousData,
  });

export const useMetSearch = (o: { q: string; page?: number; from?: number; to?: number; perPage?: number; enabled?: boolean }) =>
  useQuery({
    queryKey: ["met", o.q, o.page, o.from, o.to, o.perPage],
    queryFn: () => fetchMet(o),
    enabled: (o.enabled ?? true) && o.q.length > 1,
    placeholderData: keepPreviousData,
  });

export const useEuropeanaSearch = (o: { q: string; page?: number; from?: number; to?: number; perPage?: number; enabled?: boolean }) =>
  useQuery({
    queryKey: ["europeana", o.q, o.page, o.from, o.to, o.perPage],
    queryFn: () => fetchEuropeana(o),
    enabled: (o.enabled ?? true) && o.q.length > 1 && !!EUROPEANA_KEY,
    placeholderData: keepPreviousData,
    retry: 0,
  });

export const useCommonsSearch = (q: string, enabled = true, limit = 24, from?: number, to?: number, page = 1) =>
  useQuery({
    queryKey: ["commons", q, limit, from, to, page],
    queryFn: () => fetchCommons(q, limit, from, to, page),
    enabled: enabled && q.length > 1,
    placeholderData: keepPreviousData,
  });

export const useGeoArticles = (center: { lat: number; lon: number } | null, radius: number) =>
  useQuery({
    queryKey: ["geo", center?.lat, center?.lon, radius],
    queryFn: async () => {
      const { lat, lon } = center!;
      const d1 = 0.18; // ~20 km offset (N/S/E/W)
      const d2 = 0.36; // ~40 km offset (NE/NW/SE/SW) covering a 50 km radius
      const pts: [number, number, number][] = [
        [lat, lon, 25],
        [lat + d1, lon, 15],
        [lat - d1, lon, 15],
        [lat, lon + d1, 15],
        [lat, lon - d1, 15],
        [lat + d2, lon + d2, 12],
        [lat + d2, lon - d2, 12],
        [lat - d2, lon + d2, 12],
        [lat - d2, lon - d2, 12],
      ];
      const settled = await Promise.allSettled(pts.map(([la, lo, lim]) => geoSearchWikipedia(la, lo, radius, lim)));
      const seen = new Set<string>();
      const all = [];
      for (const r of settled) {
        if (r.status !== "fulfilled") continue;
        for (const p of r.value) {
          const item = wikiPageToItem(p);
          if (!seen.has(item.id)) {
            seen.add(item.id);
            all.push(item);
          }
        }
      }
      return cacheItems(all);
    },
    enabled: !!center,
    staleTime: DAY,
    retry: 1,
  });

export const useItem = (id?: string) =>
  useQuery({ queryKey: ["item", id], queryFn: () => lookupItem(id!), enabled: !!id, staleTime: DAY });
