import type { HistoricalItem, SourceResult } from "../types";
import { cacheItems } from "../lib/itemCache";
import { searchWikipedia, searchCommons } from "./api/wikipedia";
import { searchLoc, type LocFormat } from "./api/loc";
import { searchMetIds, getMetObject } from "./api/met";
import { searchEuropeana } from "./api/europeana";
import { wikiPageToItem } from "./adapters/articleAdapter";
import { metToItem } from "./adapters/artworkAdapter";
import { locToItem, europeanaToItem, commonsToItem } from "./adapters/archiveAdapter";

const nonNull = (x: HistoricalItem | null): x is HistoricalItem => x !== null;

export async function fetchWikipedia(q: string, limit = 12): Promise<SourceResult> {
  const pages = await searchWikipedia(q, Math.min(limit * 2, 20));
  const all = cacheItems(pages.map(wikiPageToItem));
  const withImages = all.filter((i) => Boolean(i.imageUrl)).slice(0, limit);
  const items = withImages.length > 0 ? withImages : all.slice(0, limit);
  return { items, total: items.length };
}

export async function fetchLoc(o: { q: string; format?: LocFormat; page?: number; from?: number; to?: number; perPage?: number }): Promise<SourceResult> {
  try {
    const data = await searchLoc(o);
    const items = cacheItems((data.results ?? []).map(locToItem).filter(nonNull).filter((i) => i.imageUrl));
    return { items, total: data.pagination?.total, hasMore: Boolean(data.pagination?.next) };
  } catch {
    // loc.gov blocks direct browser requests (403/CORS); fall back to Wikimedia Commons.
    const suffix = o.format === "maps" ? " map" : o.format === "manuscripts" ? " manuscript" : "";
    const files = await searchCommons(`${o.q}${suffix}`.trim(), o.perPage ?? 24);
    const items = cacheItems(files.map(commonsToItem).filter(nonNull));
    return { items, total: items.length };
  }
}

export async function fetchMet(o: { q: string; page?: number; from?: number; to?: number; perPage?: number }): Promise<SourceResult> {
  const { q, page = 1, from, to, perPage = 16 } = o;
  const ids = await searchMetIds(q, from, to);
  const slice = ids.slice((page - 1) * perPage, page * perPage);
  const settled = await Promise.allSettled(slice.map((id) => getMetObject(id)));
  const items = settled
    .filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof getMetObject>>> => r.status === "fulfilled")
    .map((r) => metToItem(r.value))
    .filter((i) => i.imageUrl);
  cacheItems(items);
  return { items, total: ids.length, hasMore: page * perPage < ids.length };
}

export async function fetchEuropeana(o: { q: string; page?: number; from?: number; to?: number; perPage?: number }): Promise<SourceResult> {
  const data = await searchEuropeana({ q: o.q, page: o.page, from: o.from, to: o.to, rows: o.perPage ?? 24 });
  const items = cacheItems((data.items ?? []).map(europeanaToItem).filter((i) => i.imageUrl));
  const page = o.page ?? 1;
  return { items, total: data.totalResults, hasMore: page * (o.perPage ?? 24) < data.totalResults };
}

export async function fetchCommons(q: string, limit = 24): Promise<SourceResult> {
  const files = await searchCommons(q, limit);
  const items = cacheItems(files.map(commonsToItem).filter(nonNull));
  return { items, total: items.length };
}
