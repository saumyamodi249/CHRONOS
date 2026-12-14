import type { HistoricalItem } from "../types";
import { db } from "../lib/db";
import { getCachedItem, cacheItems } from "../lib/itemCache";
import { getWikiSummary, getCommonsFile } from "./api/wikipedia";
import { getMetObject } from "./api/met";
import { getLocItem } from "./api/loc";
import { wikiSummaryToItem } from "./adapters/articleAdapter";
import { metToItem } from "./adapters/artworkAdapter";
import { commonsToItem } from "./adapters/archiveAdapter";
import { https, stripHtml } from "../utils/text";
import { parseYear } from "../utils/year";

/** Resolve an item by id: memory cache, then saved items, then the provider's own API. */
export async function lookupItem(id: string): Promise<HistoricalItem | undefined> {
  const hit = getCachedItem(id);
  if (hit) return hit;
  const saved = await db.saved.get(id);
  if (saved) return saved.item;

  const sep = id.indexOf(":");
  const kind = id.slice(0, sep);
  const rest = id.slice(sep + 1);
  let item: HistoricalItem | undefined;

  if (kind === "wiki") item = wikiSummaryToItem(await getWikiSummary(rest));
  else if (kind === "met") item = metToItem(await getMetObject(Number(rest)));
  else if (kind === "commons") {
    const f = await getCommonsFile(rest);
    item = f ? commonsToItem(f) ?? undefined : undefined;
  } else if (kind === "loc") {
    const data = await getLocItem(rest);
    const it = data?.item ?? {};
    const img: string[] = it.image_url ?? [];
    const res = data?.resources?.[0]?.image as string | undefined;
    const urls = (img.length ? img : res ? [res] : []).map((u: string) => https(u)!);
    item = {
      id,
      title: it.title ?? "Untitled",
      description: stripHtml(Array.isArray(it.description) ? it.description.join(" ") : it.description) || undefined,
      type: "photograph",
      imageUrl: urls[1] ?? urls[0],
      fullImageUrl: urls[urls.length - 1],
      source: "Library of Congress",
      sourceId: "loc",
      sourceUrl: `https://www.loc.gov${rest}`,
      date: it.date,
      year: parseYear(it.date),
      dateKind: "created",
      license: "Rights vary. Check the Library of Congress rights statement on the item page.",
    };
  }
  // Europeana records are only reachable through search results (cached) or saved items.
  if (item) cacheItems([item]);
  return item;
}
