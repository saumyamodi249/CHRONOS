import type { HistoricalItem } from "../../types";
import type { LocResult } from "../api/loc";
import type { EuropeanaItem } from "../api/europeana";
import type { CommonsFile } from "../api/wikipedia";
import { https, stripHtml } from "../../utils/text";
import { parseYear } from "../../utils/year";

const first = <T,>(v?: T | T[]): T | undefined => (Array.isArray(v) ? v[0] : v);

function locPath(raw: string): string {
  try {
    return new URL(raw, "https://www.loc.gov").pathname;
  } catch {
    return raw;
  }
}

export function locToItem(r: LocResult): HistoricalItem | null {
  const urls = (r.image_url ?? []).map((u) => https(u)!).filter(Boolean);
  const path = locPath(r.id || r.url || "");
  if (!path) return null;
  const desc = Array.isArray(r.description) ? r.description.join(" ") : r.description;
  const rights = first(r.rights_advisory);
  return {
    id: `loc:${path}`,
    title: r.title || "Untitled",
    description: stripHtml(desc) || undefined,
    type: "photograph",
    imageUrl: urls[1] ?? urls[0],
    fullImageUrl: urls[urls.length - 1],
    source: "Library of Congress",
    sourceId: "loc",
    sourceUrl: https(r.url) ?? `https://www.loc.gov${path}`,
    date: r.date,
    year: parseYear(r.date),
    dateKind: "created",
    location: r.location?.slice(0, 2).join(", "),
    creator: r.contributor?.[0],
    license: rights ? stripHtml(rights) : "Rights vary. Check the Library of Congress rights statement on the item page.",
  };
}

export function europeanaToItem(r: EuropeanaItem): HistoricalItem {
  const year = first(r.year);
  const rights = first(r.rights);
  return {
    id: `eu:${r.id}`,
    title: first(r.title) ?? "Untitled",
    description: first(r.dcDescription),
    type: r.type === "IMAGE" ? "photograph" : "artifact",
    imageUrl: https(first(r.edmPreview)),
    fullImageUrl: https(first(r.edmPreview)),
    source: first(r.dataProvider) ? `${first(r.dataProvider)} via Europeana` : "Europeana",
    sourceId: "europeana",
    sourceUrl: https(first(r.guid)) ?? `https://www.europeana.eu/item${r.id}`,
    date: year,
    year: parseYear(year),
    dateKind: "created",
    location: first(r.country),
    creator: first(r.dcCreator),
    license: rights ?? "See Europeana item page",
  };
}

export function commonsToItem(f: CommonsFile): HistoricalItem | null {
  const info = f.imageinfo?.[0];
  if (!info) return null;
  const m = info.extmetadata ?? {};
  const dateText = stripHtml(m.DateTimeOriginal?.value);
  const title = stripHtml(m.ObjectName?.value) || f.title.replace(/^File:/, "").replace(/\.\w+$/, "");
  return {
    id: `commons:${f.title}`,
    title,
    description: stripHtml(m.ImageDescription?.value) || undefined,
    type: "photograph",
    imageUrl: info.thumburl ?? info.url,
    fullImageUrl: info.url,
    source: "Wikimedia Commons",
    sourceId: "commons",
    sourceUrl: info.descriptionurl,
    date: dateText || undefined,
    year: parseYear(dateText),
    dateKind: "created",
    creator: stripHtml(m.Artist?.value) || undefined,
    license: stripHtml(m.LicenseShortName?.value) || "See Commons file page",
    credit: stripHtml(m.Credit?.value) || undefined,
  };
}
