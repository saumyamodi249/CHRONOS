import { http } from "./http";

const BASE = "https://collectionapi.metmuseum.org/public/collection/v1";
const SEARCH_URL = "https://collectionapi.metmuseum.org/public/collection/v1.1/search";

export interface MetObject {
  objectID: number;
  title: string;
  primaryImage: string;
  primaryImageSmall: string;
  objectDate: string;
  objectBeginDate: number;
  objectEndDate: number;
  artistDisplayName: string;
  culture: string;
  period: string;
  department: string;
  medium: string;
  country: string;
  region: string;
  city: string;
  state: string;
  county: string;
  creditLine: string;
  isPublicDomain: boolean;
  objectURL: string;
  objectName: string;
}

export async function searchMetIds(q: string, from?: number, to?: number): Promise<number[]> {
  const params: Record<string, string | number | boolean> = { q, hasImages: true };
  if (from !== undefined || to !== undefined) {
    params.dateBegin = from ?? -4000;
    params.dateEnd = to ?? new Date().getFullYear();
  }
  const { data } = await http.get(SEARCH_URL, { params });
  return (data?.objectIDs ?? []) as number[];
}

export async function getMetObject(id: number): Promise<MetObject> {
  const { data } = await http.get(`${BASE}/objects/${id}`);
  return data as MetObject;
}
