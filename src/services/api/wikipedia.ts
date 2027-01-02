import { http } from "./http";

const ACTION = "https://en.wikipedia.org/w/api.php";
const REST = "https://en.wikipedia.org/api/rest_v1";
const COMMONS = "https://commons.wikimedia.org/w/api.php";

export interface WikiPage {
  pageid: number;
  title: string;
  index?: number;
  extract?: string;
  description?: string;
  fullurl?: string;
  thumbnail?: { source: string; width: number; height: number };
  coordinates?: { lat: number; lon: number }[];
}

export interface WikiSummary {
  title: string;
  description?: string;
  extract: string;
  thumbnail?: { source: string };
  originalimage?: { source: string; width: number; height: number };
  content_urls: { desktop: { page: string } };
  coordinates?: { lat: number; lon: number };
}

export interface OnThisDayEvent {
  text: string;
  year: number;
  pages: {
    title: string;
    normalizedtitle?: string;
    thumbnail?: { source: string };
    extract?: string;
    content_urls?: { desktop: { page: string } };
  }[];
}

export interface CommonsFile {
  pageid: number;
  title: string;
  imageinfo?: {
    url: string;
    thumburl?: string;
    descriptionurl: string;
    mime?: string;
    extmetadata?: Record<string, { value: string }>;
  }[];
}

const pagesOf = <T,>(data: any): T[] =>
  data?.query?.pages ? (Object.values(data.query.pages) as T[]) : [];

export async function searchWikipedia(q: string, limit = 12): Promise<WikiPage[]> {
  const { data } = await http.get(ACTION, {
    params: {
      action: "query", format: "json", origin: "*",
      generator: "search", gsrsearch: q, gsrlimit: Math.min(limit, 20), gsrnamespace: 0,
      prop: "pageimages|extracts|description|info", piprop: "thumbnail", pithumbsize: 1200, pilimit: "max", pilicense: "any",
      exintro: 1, explaintext: 1, exsentences: 3, exlimit: "max", inprop: "url",
    },
  });
  return pagesOf<WikiPage>(data).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

export async function getWikiSummary(title: string): Promise<WikiSummary> {
  try {
    const { data } = await http.get(`${REST}/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`);
    return data as WikiSummary;
  } catch (err) {
    const hits = await searchWikipedia(title, 1);
    const match = hits[0]?.title;
    if (!match) throw err;
    const { data } = await http.get(`${REST}/page/summary/${encodeURIComponent(match.replace(/ /g, "_"))}`);
    return data as WikiSummary;
  }
}

export async function getWikiExtract(title: string): Promise<string> {
  const { data } = await http.get(ACTION, {
    params: {
      action: "query", format: "json", origin: "*", prop: "extracts",
      explaintext: 1, exsectionformat: "plain", titles: title, redirects: 1,
    },
  });
  return pagesOf<{ extract?: string }>(data)[0]?.extract ?? "";
}

export async function getOnThisDay(month: number, day: number): Promise<OnThisDayEvent[]> {
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  const { data } = await http.get(`${REST}/feed/onthisday/events/${mm}/${dd}`);
  return (data?.events ?? []) as OnThisDayEvent[];
}

export async function geoSearchWikipedia(lat: number, lon: number, radius = 10000, limit = 25): Promise<WikiPage[]> {
  const { data } = await http.get(ACTION, {
    timeout: 8000,
    params: {
      action: "query", format: "json", origin: "*",
      generator: "geosearch", ggscoord: `${lat}|${lon}`, ggsradius: Math.min(radius, 10000), ggslimit: limit,
      prop: "coordinates|pageimages|extracts|description|info", colimit: "max",
      piprop: "thumbnail", pithumbsize: 1200, pilimit: "max", pilicense: "any", exintro: 1, explaintext: 1, exsentences: 2, exlimit: "max",
      inprop: "url",
    },
  });
  return pagesOf<WikiPage>(data);
}

export async function searchCommons(
  q: string,
  limit = 24,
  offset = 0
): Promise<{ files: CommonsFile[]; hasMore: boolean; total?: number }> {
  const { data } = await http.get(COMMONS, {
    params: {
      action: "query", format: "json", origin: "*",
      generator: "search", gsrsearch: q, gsrnamespace: 6, gsrlimit: limit, gsroffset: offset, gsrinfo: "totalhits",
      prop: "imageinfo", iiprop: "url|mime|extmetadata", iiurlwidth: 1200,
    },
  });
  const raw = pagesOf<CommonsFile>(data);
  const files = raw.filter((p) => {
    const mime = p.imageinfo?.[0]?.mime ?? "";
    return mime === "image/jpeg" || mime === "image/png";
  });
  const totalHits = typeof data?.query?.searchinfo?.totalhits === "number" ? data.query.searchinfo.totalhits : undefined;
  const hasMore = totalHits !== undefined ? offset + limit < totalHits : data?.continue?.gsroffset !== undefined;
  return { files, hasMore, total: totalHits };
}

export async function getCommonsFile(title: string): Promise<CommonsFile | undefined> {
  const { data } = await http.get(COMMONS, {
    params: {
      action: "query", format: "json", origin: "*", titles: title,
      prop: "imageinfo", iiprop: "url|mime|extmetadata", iiurlwidth: 1200,
    },
  });
  return pagesOf<CommonsFile>(data)[0];
}
