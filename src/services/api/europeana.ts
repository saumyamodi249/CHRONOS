import { http } from "./http";

export const EUROPEANA_KEY: string | undefined = import.meta.env.VITE_EUROPEANA_KEY;

export interface EuropeanaItem {
  id: string;
  title?: string[];
  dcDescription?: string[];
  dcCreator?: string[];
  edmPreview?: string[];
  edmIsShownAt?: string[];
  guid?: string;
  year?: string[];
  dataProvider?: string[];
  rights?: string[];
  country?: string[];
  type?: string;
}

export interface EuropeanaResponse {
  success: boolean;
  totalResults: number;
  itemsCount: number;
  items?: EuropeanaItem[];
}

export async function searchEuropeana(opts: {
  q: string; page?: number; rows?: number; from?: number; to?: number;
}): Promise<EuropeanaResponse> {
  if (!EUROPEANA_KEY) throw new Error("Europeana key missing. Add VITE_EUROPEANA_KEY to .env");
  const { q, page = 1, rows = 24, from, to } = opts;
  const p = new URLSearchParams();
  p.set("wskey", EUROPEANA_KEY);
  p.set("query", q);
  p.set("rows", String(rows));
  p.set("start", String((page - 1) * rows + 1));
  p.set("profile", "standard");
  p.append("qf", "TYPE:IMAGE");
  p.set("thumbnail", "true");
  if (from !== undefined && to !== undefined && from > 0 && to > 0) p.append("qf", `YEAR:[${from} TO ${to}]`);
  const { data } = await http.get(`https://api.europeana.eu/record/v2/search.json?${p.toString()}`);
  return data as EuropeanaResponse;
}
