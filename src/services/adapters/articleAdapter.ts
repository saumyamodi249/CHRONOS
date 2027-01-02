import type { HistoricalItem } from "../../types";
import type { OnThisDayEvent, WikiPage, WikiSummary } from "../api/wikipedia";

const WIKI_LICENSE = "Text: CC BY-SA 4.0 (Wikipedia). Images: see the file page on Wikimedia Commons.";
export const wikiUrl = (title: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;

/** Upscale Wikimedia `/thumb/.../320px-...` URLs so cards & detail views stay sharp. */
function upscaleWikiThumb(url?: string, width = 1200): string | undefined {
  if (!url) return undefined;
  return url.includes("/thumb/") ? url.replace(/\/\d+px-/, `/${width}px-`) : url;
}

export function wikiPageToItem(p: WikiPage): HistoricalItem {
  return {
    id: `wiki:${p.title}`,
    title: p.title,
    description: p.extract || p.description,
    type: "article",
    imageUrl: upscaleWikiThumb(p.thumbnail?.source),
    source: "Wikipedia",
    sourceId: "wikipedia",
    sourceUrl: p.fullurl ?? wikiUrl(p.title),
    dateKind: "topic",
    license: WIKI_LICENSE,
    coords: p.coordinates?.[0] ? { lat: p.coordinates[0].lat, lon: p.coordinates[0].lon } : undefined,
  };
}

export function wikiSummaryToItem(s: WikiSummary): HistoricalItem {
  return {
    id: `wiki:${s.title}`,
    title: s.title,
    description: s.extract,
    type: "article",
    imageUrl: upscaleWikiThumb(s.thumbnail?.source) ?? s.originalimage?.source,
    fullImageUrl: s.originalimage?.source,
    source: "Wikipedia",
    sourceId: "wikipedia",
    sourceUrl: s.content_urls.desktop.page,
    dateKind: "topic",
    license: WIKI_LICENSE,
    coords: s.coordinates ? { lat: s.coordinates.lat, lon: s.coordinates.lon } : undefined,
  };
}

/** Wikipedia "On this day" entries are real dated events, so they get dateKind "event". */
export function onThisDayToItem(e: OnThisDayEvent, month?: number, day?: number): HistoricalItem {
  const page = e.pages?.[0];
  const imgPage = e.pages?.find((p) => p.thumbnail?.source);
  const title = page?.normalizedtitle ?? page?.title ?? e.text;
  const dayMonth =
    month && day
      ? new Date(Date.UTC(2000, month - 1, day)).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        })
      : undefined;
  const yearLabel = e.year < 0 ? `${-e.year} BCE` : String(e.year);
  return {
    id: `wiki:${page?.title ?? e.text}`,
    title: e.text,
    description: page?.extract,
    type: "article",
    imageUrl: upscaleWikiThumb(imgPage?.thumbnail?.source) ?? imgPage?.originalimage?.source,
    source: "Wikipedia · On this day",
    sourceId: "wikipedia",
    sourceUrl: page?.content_urls?.desktop.page ?? wikiUrl(title),
    date: dayMonth ? `${dayMonth} ${yearLabel}` : yearLabel,
    year: e.year,
    dateKind: "event",
    license: WIKI_LICENSE,
  };
}
