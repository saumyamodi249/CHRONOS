import { http } from "./http";

export interface GeoAddress {
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  state?: string;
  country?: string;
}

export interface GeoPlace {
  place_id: number;
  name: string;
  display_name: string;
  lat: string;
  lon: string;
  type: string;
  boundingbox: [string, string, string, string];
  address?: GeoAddress;
}

/** Format as "City, State, Country" for disambiguation chips. */
export function formatPlaceLabel(p: GeoPlace): string {
  const a = p.address;
  if (!a) return p.display_name;
  const city = a.city || a.town || a.village || a.municipality || p.name;
  const parts = [city, a.state, a.country].filter(Boolean);
  return [...new Set(parts)].join(", ") || p.display_name;
}

/** OpenStreetMap Nominatim. Public usage policy: max ~1 request/second, so only call on submit. */
export async function geocode(q: string): Promise<GeoPlace[]> {
  const { data } = await http.get("https://nominatim.openstreetmap.org/search", {
    params: { q, format: "jsonv2", addressdetails: 1, limit: 8, "accept-language": "en" },
  });
  return data as GeoPlace[];
}

export async function reverseGeocode(lat: number, lon: number): Promise<GeoPlace | undefined> {
  const { data } = await http.get("https://nominatim.openstreetmap.org/reverse", {
    params: { lat, lon, format: "jsonv2", addressdetails: 1, "accept-language": "en" },
  });
  return data as GeoPlace;
}
