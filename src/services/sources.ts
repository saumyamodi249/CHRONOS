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

function filterByYear(items: HistoricalItem[], from?: number, to?: number): HistoricalItem[] {
  if (from === undefined && to === undefined) return items;
  return items.filter((i) => i.year !== undefined && (from === undefined || i.year >= from) && (to === undefined || i.year <= to));
}

export async function fetchLoc(o: { q: string; format?: LocFormat; page?: number; from?: number; to?: number; perPage?: number }): Promise<SourceResult> {
  try {
    const data = await searchLoc(o);
    const items = cacheItems((data.results ?? []).map(locToItem).filter(nonNull).filter((i) => i.imageUrl));
    return { items, total: data.pagination?.total, hasMore: Boolean(data.pagination?.next) };
  } catch {
    // loc.gov blocks direct browser requests (403/CORS); fall back to Wikimedia Commons.
    const suffix = o.format === "maps" ? " map" : o.format === "manuscripts" ? " manuscript" : "";
    const hasRange = o.from !== undefined || o.to !== undefined;
    const limit = hasRange ? 50 : (o.perPage ?? 24);
    const offset = ((o.page ?? 1) - 1) * limit;
    const { files, hasMore } = await searchCommons(`${o.q}${suffix}`.trim(), limit, offset);
    const items = filterByYear(cacheItems(files.map(commonsToItem).filter(nonNull)), o.from, o.to);
    return { items, total: items.length, hasMore };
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
  const hasMore = page * perPage < ids.length;
  return { items, total: hasMore ? ids.length : page === 1 ? items.length : undefined, hasMore };
}

export async function fetchEuropeana(o: { q: string; page?: number; from?: number; to?: number; perPage?: number }): Promise<SourceResult> {
  const data = await searchEuropeana({ q: o.q, page: o.page, from: o.from, to: o.to, rows: o.perPage ?? 24 });
  const items = cacheItems((data.items ?? []).map(europeanaToItem).filter((i) => i.imageUrl));
  const page = o.page ?? 1;
  return { items, total: data.totalResults, hasMore: page * (o.perPage ?? 24) < data.totalResults };
}

export async function fetchCommons(q: string, limit = 24, from?: number, to?: number, page = 1): Promise<SourceResult> {
  const hasRange = from !== undefined || to !== undefined;
  const pageSize = hasRange ? 50 : limit;
  const offset = (page - 1) * pageSize;
  const { files, hasMore, total } = await searchCommons(q, pageSize, offset);
  const items = filterByYear(cacheItems(files.map(commonsToItem).filter(nonNull)), from, to);
  return { items, total: hasRange || (!hasMore && page === 1) ? items.length : (total ?? items.length), hasMore };
}
