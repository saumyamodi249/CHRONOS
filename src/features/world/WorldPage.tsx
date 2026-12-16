import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { LuSearch, LuLocateFixed, LuInfo } from "react-icons/lu";
import { PageHeader, Spinner, ErrorState, EmptyState, SafeImage } from "../../components/common/ui";
import SaveButton from "../../components/common/SaveButton";
import { linkFor } from "../../components/cards/ItemCard";
import { useGeoArticles } from "../../services/queries";
import { geocode, reverseGeocode, formatPlaceLabel, type GeoPlace } from "../../services/api/nominatim";
import { getWikiSummary } from "../../services/api/wikipedia";
import { useExplorerStore, type WorldCenter } from "../../store/useExplorerStore";

const HISTORIC = /(temple|fort|palace|mosque|church|cathedral|museum|ruins|tomb|monument|castle|heritage|historic|archaeolog|mausoleum|gate|stepwell|memorial|shrine|synagogue|abbey|monastery|walls|ancient|century|battle|ashram)/i;

type MapMode = "satellite" | "map";

function makeStyle(mode: MapMode): maplibregl.StyleSpecification {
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

export default function WorldPage() {
  const [searchParams] = useSearchParams();
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markers = useRef<maplibregl.Marker[]>([]);

  const paramLat = Number(searchParams.get("lat"));
  const paramLon = Number(searchParams.get("lon"));
  const paramName = searchParams.get("name");
  const hasParamCoords = searchParams.has("lat") && searchParams.has("lon") && !Number.isNaN(paramLat) && !Number.isNaN(paramLon);

  const {
    worldQuery,
    worldChoices,
    worldSelectedPlaceId,
    worldCenter,
    worldMapMode,
    set: setStore,
  } = useExplorerStore();

  const [query, setQuery] = useState(worldQuery);
  const [choices, setChoicesState] = useState<GeoPlace[]>(worldChoices);
  const [selectedPlaceId, setSelectedPlaceIdState] = useState<number | undefined>(worldSelectedPlaceId);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string>();
  const [center, setCenterState] = useState<WorldCenter>(() =>
    hasParamCoords
      ? { lat: paramLat, lon: paramLon, name: paramName || "Selected location" }
      : worldCenter
  );
  const [historicOnly, setHistoricOnly] = useState(true);
  const [activeId, setActiveId] = useState<string>();
  const [mapMode, setMapModeState] = useState<MapMode>(worldMapMode);
  const initialMode = useRef(mapMode);

  const setCenter = (next: WorldCenter) => {
    setCenterState(next);
    setStore({ worldCenter: next });
  };
  const setChoices = (next: GeoPlace[]) => {
    setChoicesState(next);
    setStore({ worldChoices: next });
  };
  const setSelectedPlaceId = (id?: number) => {
    setSelectedPlaceIdState(id);
    setStore({ worldSelectedPlaceId: id });
  };
  const setMapMode = (mode: MapMode) => {
    setMapModeState(mode);
    setStore({ worldMapMode: mode });
  };

  const geo = useGeoArticles({ lat: center.lat, lon: center.lon }, 10000);
  const items = useMemo(() => {
    const matched = (geo.data ?? []).filter(
      (i) => i.coords && (!historicOnly || HISTORIC.test(`${i.title} ${i.description ?? ""}`))
    );
    const withImages = matched.filter((i) => Boolean(i.imageUrl));
    return withImages.length > 0 ? withImages : matched;
  }, [geo.data, historicOnly]);

  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    const map = new maplibregl.Map({ container: mapEl.current, style: makeStyle(mapMode), center: [center.lon, center.lat], zoom: 11, attributionControl: false });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (initialMode.current === mapMode) return;
    initialMode.current = mapMode;
    mapRef.current?.setStyle(makeStyle(mapMode));
  }, [mapMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markers.current.forEach((m) => m.remove());
    markers.current = items.map((item) => {
      const el = document.createElement("button");
      el.setAttribute("aria-label", item.title);
      el.style.cssText = "width:14px;height:14px;border-radius:50%;background:var(--theme-gold);border:2px solid var(--theme-bg);box-shadow:0 0 0 3px rgba(185,154,101,.35);cursor:pointer;padding:0";
      const popup = new maplibregl.Popup({ offset: 14, closeButton: false }).setText(item.title);
      el.addEventListener("click", () => {
        setActiveId(item.id);
        document.getElementById(`place-${item.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      return new maplibregl.Marker({ element: el }).setLngLat([item.coords!.lon, item.coords!.lat]).setPopup(popup).addTo(map);
    });
  }, [items]);

  const fly = (lat: number, lon: number, zoom = 14) => mapRef.current?.flyTo({ center: [lon, lat], zoom, duration: 1400 });

  const choose = (p: GeoPlace) => {
    const lat = Number(p.lat), lon = Number(p.lon);
    const label = formatPlaceLabel(p);
    setSelectedPlaceId(p.place_id);
    setCenter({ lat, lon, name: label.split(",")[0] || p.name });
    const [s, n, w, e] = p.boundingbox.map(Number);
    if (Math.max(n - s, e - w) > 1) mapRef.current?.fitBounds([[w, s], [e, n]], { padding: 40, duration: 1400 });
    else fly(lat, lon, 11);
  };

  const isSettlement = (p: GeoPlace) =>
    p.type === "city" || p.type === "town" || p.type === "village" || p.type === "administrative" || p.type === "country";

  const dedupeByCityStateCountry = (places: GeoPlace[]) => {
    const sorted = [...places].sort((a, b) => Number(isSettlement(b)) - Number(isSettlement(a)));
    const seen = new Set<string>();
    const out: GeoPlace[] = [];
    for (const p of sorted) {
      const key = formatPlaceLabel(p).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(p);
      }
    }
    return out;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    if (!term) return;
    setStore({ worldQuery: term });
    setGeoLoading(true); setGeoError(undefined); setChoices([]);
    try {
      const r = await geocode(term);
      const unique = dedupeByCityStateCountry(r);
      const settlements = unique.filter(isSettlement);
      if (settlements.length > 0) {
        setChoices(settlements);
        choose(settlements[0]);
      } else {
        // If Nominatim only returned small POIs (e.g. airport/bus port), try Wikipedia's coordinates for the city itself.
        const wiki = await getWikiSummary(term).catch(() => undefined);
        if (wiki?.coordinates) {
          const rev = await reverseGeocode(wiki.coordinates.lat, wiki.coordinates.lon).catch(() => undefined);
          const a = rev?.address;
          const label = [wiki.title, a?.state, a?.country].filter(Boolean).join(", ");
          const synthetic: GeoPlace = {
            place_id: -Date.now(),
            name: wiki.title,
            display_name: label,
            lat: String(wiki.coordinates.lat),
            lon: String(wiki.coordinates.lon),
            type: "city",
            boundingbox: [
              String(wiki.coordinates.lat - 0.08),
              String(wiki.coordinates.lat + 0.08),
              String(wiki.coordinates.lon - 0.08),
              String(wiki.coordinates.lon + 0.08),
            ],
            address: { city: wiki.title, state: a?.state, country: a?.country },
          };
          setChoices([synthetic]);
          choose(synthetic);
        } else if (unique[0]) {
          setChoices(unique);
          choose(unique[0]);
        } else {
          setGeoError("No matching place found. Try a city or country name.");
        }
      }
    } catch (err) {
      setGeoError(err instanceof Error ? err.message : "Place search failed");
    } finally { setGeoLoading(false); }
  };

  const searchHere = () => {
    const c = mapRef.current?.getCenter();
    if (c) setCenter({ lat: c.lat, lon: c.lng, name: "this area" });
  };

  return (
    <>
      <PageHeader eyebrow="World Through Time" title="Places, and what happened there." description="Search a city or country to explore all Wikipedia landmarks and historic sites across the entire area at once.">
        <form onSubmit={submit} className="flex flex-col gap-3 md:max-w-2xl md:flex-row">
          <div className="relative flex-1">
            <LuSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-faint)]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a city or country, e.g. Rome" aria-label="Search places" className="h-12 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] pl-11 pr-4 text-sm outline-none focus:border-[var(--theme-gold)]/60" />
          </div>
          <button className="h-12 rounded-[10px] bg-[var(--theme-gold)] px-7 text-xs font-semibold text-[var(--theme-on-gold)] hover:bg-[var(--theme-gold-soft)]">Go</button>
        </form>
        {geoLoading && <Spinner label="Finding place" />}
        {geoError && <p className="mt-3 text-sm text-[var(--theme-danger-text)]">{geoError}</p>}
        {choices.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            {choices.map((c) => (
              <button
                key={c.place_id}
                onClick={() => choose(c)}
                className={`rounded-[10px] border px-3.5 py-1.5 transition ${selectedPlaceId === c.place_id
                  ? "border-[var(--theme-gold)] bg-[var(--theme-gold)]/15 text-[var(--theme-gold-soft)]"
                  : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-gold)] hover:text-[var(--theme-ink)]"
                  }`}
              >
                {formatPlaceLabel(c)}
              </button>
            ))}
          </div>
        )}
      </PageHeader>

      <div className="grid gap-6 pt-6 md:gap-8 md:pt-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="relative">
          <div ref={mapEl} className="h-[260px] overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] md:h-[340px] lg:h-[400px]" />
          <button onClick={searchHere} className="absolute left-4 top-4 flex items-center gap-2 rounded-[10px] border border-[var(--theme-gold)]/40 bg-[var(--theme-bg)]/90 px-4 py-2 text-xs font-medium text-[var(--theme-gold-soft)] backdrop-blur hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">
            <LuLocateFixed size={14} /> Search this area
          </button>
          <div className="absolute bottom-4 left-4 flex overflow-hidden rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-bg)]/90 text-xs backdrop-blur">
            <button onClick={() => setMapMode("satellite")} className={`rounded-[10px] px-3.5 py-1.5 transition ${mapMode === "satellite" ? "bg-[var(--theme-gold)] font-semibold text-[var(--theme-bg)]" : "font-medium text-[var(--theme-muted)] hover:text-[var(--theme-ink)]"}`}>
              Satellite
            </button>
            <button onClick={() => setMapMode("map")} className={`rounded-[10px] px-3.5 py-1.5 transition ${mapMode === "map" ? "bg-[var(--theme-gold)] font-semibold text-[var(--theme-bg)]" : "font-medium text-[var(--theme-muted)] hover:text-[var(--theme-ink)]"}`}>
              Map
            </button>
          </div>
          <div className="group absolute bottom-4 right-4">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-bg)]/90 px-3 py-1.5 text-xs font-medium text-[var(--theme-muted)] backdrop-blur transition hover:border-[var(--theme-gold)]/40 hover:text-[var(--theme-ink)] focus:text-[var(--theme-ink)]"
            >
              <div>Sources &amp; Attributions</div>
              <LuInfo size={13} />
            </button>
            <div className="pointer-events-none absolute bottom-full right-0 z-20 mb-2 w-64 max-w-[calc(100vw-4rem)] rounded-lg border border-[var(--theme-gold)]/30 bg-[var(--theme-surface-bg)]/95 p-3 text-xs leading-5 text-[var(--theme-muted)] opacity-0 shadow-xl backdrop-blur transition group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 md:w-80">
              Articles sourced from Wikipedia. Place information provided by OpenStreetMap. Satellite images © Esri. Map data © OpenStreetMap contributors.
            </div>
          </div>
        </div>

        <div className="flex max-h-[340px] flex-col md:max-h-[400px] lg:max-h-[400px]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-serif text-2xl font-medium text-[var(--theme-ink)]">Near {center.name}</p>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--theme-muted)]">
              <input type="checkbox" checked={historicOnly} onChange={(e) => setHistoricOnly(e.target.checked)} className="accent-[var(--theme-gold)]" /> Historic sites only
            </label>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {geo.isLoading ? <Spinner label="Loading nearby articles" /> : geo.error ? (
              <ErrorState error={geo.error} onRetry={() => geo.refetch()} />
            ) : items.length === 0 ? (
              <EmptyState title="No sites found here" hint="Turn off “Historic sites only”, pan the map, and press “Search this area”." />
            ) : items.map((item) => (
              <div id={`place-${item.id}`} key={item.id} className={`relative flex gap-4 rounded-lg border p-3 transition ${activeId === item.id ? "border-[var(--theme-gold)]/60 bg-[var(--theme-gold)]/[0.05]" : "border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]"}`}>
                <button onClick={() => { setActiveId(item.id); fly(item.coords!.lat, item.coords!.lon); }} className="shrink-0">
                  <SafeImage src={item.imageUrl} alt={item.title} className="h-20 w-24 rounded object-cover" />
                </button>
                <div className="min-w-0 flex-1 pr-8">
                  <Link to={linkFor(item)} className="font-serif text-lg font-medium leading-tight text-[var(--theme-ink)] hover:text-[var(--theme-gold-soft)]">{item.title}</Link>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--theme-muted)]">{item.description || `Historic site near ${center.name} · Wikipedia`}</p>
                </div>
                <div className="absolute right-2 top-2"><SaveButton item={item} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
