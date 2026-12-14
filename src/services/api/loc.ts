import { http } from "./http";

export type LocFormat = "photos" | "maps" | "manuscripts";

export interface LocResult {
  id: string;
  title?: string;
  date?: string;
  url?: string;
  image_url?: string[];
  description?: string[] | string;
  contributor?: string[];
  location?: string[];
  original_format?: string[];
  rights_advisory?: string | string[];
}

export interface LocResponse {
  results: LocResult[];
  pagination?: { total?: number; next?: string | null; current?: number; perpage?: number };
}

export async function searchLoc(opts: {
  q: string; format?: LocFormat; page?: number; perPage?: number; from?: number; to?: number;
}): Promise<LocResponse> {
  const { q, format = "photos", page = 1, perPage = 24, from, to } = opts;
  const params: Record<string, string | number> = { q, fo: "json", c: perPage, sp: page, at: "results,pagination" };
  if (from !== undefined && to !== undefined && from > 0 && to > 0) params.dates = `${from}/${to}`;
  const { data } = await http.get(`https://www.loc.gov/${format}/`, { params });
  return data as LocResponse;
}

export async function getLocItem(path: string): Promise<any> {
  const { data } = await http.get(`https://www.loc.gov${path}`, { params: { fo: "json" } });
  return data;
}
