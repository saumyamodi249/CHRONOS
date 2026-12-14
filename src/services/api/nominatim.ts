import { http } from "./http";

export interface GeoPlace {
  place_id: number;
  name: string;
  display_name: string;
  lat: string;
  lon: string;
  type: string;
  boundingbox: [string, string, string, string];
}

/** OpenStreetMap Nominatim. Public usage policy: max ~1 request/second, so only call on submit. */
export async function geocode(q: string): Promise<GeoPlace[]> {
  const { data } = await http.get("https://nominatim.openstreetmap.org/search", {
    params: { q, format: "jsonv2", limit: 6 },
  });
  return data as GeoPlace[];
}
