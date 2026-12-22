import type * as maplibregl from "maplibre-gl";
import type { GeoPlace } from "../services/api/nominatim";
import type { HistoricalItem } from "../types";
import type { MapMode } from "../types/world-through-time";

export const MAP_DEFAULT_ZOOM = 11;
export const MAP_FLY_ZOOM = 14;
export const MAP_SEARCH_RADIUS = 50000;
export const HISTORIC_PATTERN =
  /(temple|fort|palace|mosque|church|cathedral|basilica|chapel|museum|ruins|tomb|monument|castle|heritage|historic|archaeolog|mausoleum|gate|stepwell|memorial|shrine|synagogue|abbey|monastery|convent|walls|ancient|century|battle|ashram|forum|colosseum|amphitheat|pantheon|obelisk|fountain|piazza|arch|villa|citadel|aqueduct|column|statue|roman|medieval|renaissance|catacomb|sanctuary|tower)/i;

/** Builds the MapLibre raster style specification for satellite or street map mode. */
export function makeMapStyle(mode: MapMode): maplibregl.StyleSpecification {
  if (mode === "satellite") {
    return {
      version: 8,
      sources: {
        esri: {
          type: "raster",
          tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
          tileSize: 256,
          attribution: "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics",
        },
        labels: {
          type: "raster",
          tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"],
          tileSize: 256,
        },
      },
      layers: [
        { id: "esri", type: "raster", source: "esri" },
        { id: "labels", type: "raster", source: "labels" },
      ],
    };
  }

  return {
    version: 8,
    sources: {
      osm: {
        type: "raster",
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors",
      },
    },
    layers: [{ id: "osm", type: "raster", source: "osm" }],
  };
}

/** Checks whether a Nominatim place represents a settlement or region. */
export function isSettlement(p: GeoPlace) {
  return p.type === "city" || p.type === "town" || p.type === "village" || p.type === "administrative" || p.type === "country";
}

/** Deduplicates geocoded places by formatted label, prioritizing settlements first. */
export function dedupePlaces(places: GeoPlace[], formatLabel: (p: GeoPlace) => string) {
  const sorted = [...places].sort((a, b) => Number(isSettlement(b)) - Number(isSettlement(a)));
  const seen = new Set<string>();
  const out: GeoPlace[] = [];
  for (const p of sorted) {
    const key = formatLabel(p).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(p);
    }
  }
  return out;
}

/** Calculates the coordinate span of a place bounding box. */
export function calcBoundsSpan(boundingbox: string[]) {
  const [s, n, w, e] = boundingbox.map(Number);
  return { s, n, w, e, span: Math.max(n - s, e - w) };
}

/** Filters nearby Wikipedia items by coordinates, historic keywords, and image availability. */
export function filterWorldItems(data: HistoricalItem[] | undefined, historicOnly: boolean) {
  const matched = (data ?? []).filter(
    (i) => i.coords && (!historicOnly || HISTORIC_PATTERN.test(`${i.title} ${i.description ?? ""}`))
  );
  const withImages = matched.filter((i) => Boolean(i.imageUrl));
  return withImages.length > 0 ? withImages : matched;
}

/** Builds a synthetic GeoPlace fallback from Wikipedia coordinates. */
export function buildSyntheticPlace(
  title: string,
  lat: number,
  lon: number,
  address?: { state?: string; country?: string }
): GeoPlace {
  const label = [title, address?.state, address?.country].filter(Boolean).join(", ");
  return {
    place_id: -Date.now(),
    name: title,
    display_name: label,
    lat: String(lat),
    lon: String(lon),
    type: "city",
    boundingbox: [String(lat - 0.08), String(lat + 0.08), String(lon - 0.08), String(lon + 0.08)],
    address: { city: title, state: address?.state, country: address?.country },
  };
}
