import { createContext, createElement, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import * as maplibregl from "maplibre-gl";
import { useGeoArticles } from "../services/queries";
import { formatPlaceLabel, geocode, reverseGeocode, type GeoPlace } from "../services/api/nominatim";
import { getWikiSummary } from "../services/api/wikipedia";
import { useExplorerStore } from "../store/useExplorerStore";
import type { MapMode, WorldCenter } from "../types/world-through-time";
import {
  buildSyntheticPlace,
  calcBoundsSpan,
  dedupePlaces,
  filterWorldItems,
  isSettlement,
  makeMapStyle,
  MAP_DEFAULT_ZOOM,
  MAP_FLY_ZOOM,
  MAP_SEARCH_RADIUS,
} from "../utils/worldThroughTime";

/** Manages World Through Time map state, geocoding, markers, and nearby Wikipedia landmarks. */
function useWorldThroughTime() {
  const [searchParams] = useSearchParams();
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markers = useRef<Map<string, { marker: maplibregl.Marker; dot: HTMLButtonElement }>>(new Map());

  const paramLat = Number(searchParams.get("lat"));
  const paramLon = Number(searchParams.get("lon"));
  const paramName = searchParams.get("name");
  const hasParamCoords =
    searchParams.has("lat") && searchParams.has("lon") && !Number.isNaN(paramLat) && !Number.isNaN(paramLon);

  const {
    worldQuery,
    worldChoices: choices,
    worldSelectedPlaceId: selectedPlaceId,
    worldCenter,
    worldMapMode: mapMode,
    set: setStore,
  } = useExplorerStore();

  const [query, setQuery] = useState(worldQuery);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string>();
  const [center, setCenterState] = useState<WorldCenter>(() =>
    hasParamCoords ? { lat: paramLat, lon: paramLon, name: paramName || "Selected location" } : worldCenter
  );
  const [historicOnly, setHistoricOnly] = useState(true);
  const [activeId, setActiveId] = useState<string>();
  const initialMode = useRef(mapMode);

  const setCenter = (next: WorldCenter) => {
    setCenterState(next);
    setStore({ worldCenter: next });
  };
  const setMapMode = (worldMapMode: MapMode) => setStore({ worldMapMode });

  const geo = useGeoArticles({ lat: center.lat, lon: center.lon }, MAP_SEARCH_RADIUS);
  const items = useMemo(() => filterWorldItems(geo.data, historicOnly), [geo.data, historicOnly]);

  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: mapEl.current,
      style: makeMapStyle(mapMode),
      center: [center.lon, center.lat],
      zoom: MAP_DEFAULT_ZOOM,
      attributionControl: false,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    mapRef.current = map;

    const observer = new ResizeObserver(() => map.resize());
    observer.observe(mapEl.current);

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (initialMode.current === mapMode) return;
    initialMode.current = mapMode;
    mapRef.current?.setStyle(makeMapStyle(mapMode));
  }, [mapMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markers.current.forEach(({ marker }) => marker.remove());
    markers.current.clear();

    for (const item of items) {
      const wrapper = document.createElement("div");
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", item.title);
      dot.style.cssText =
        "display:block;width:14px;height:14px;border-radius:50%;background:var(--theme-gold);border:2px solid var(--theme-bg);box-shadow:0 0 0 3px rgba(185,154,101,.35);cursor:pointer;padding:0;transition:transform .15s ease,box-shadow .15s ease";
      wrapper.appendChild(dot);

      const popup = new maplibregl.Popup({ offset: 14, closeButton: false }).setText(item.title);
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        setActiveId(item.id);
        document.getElementById(`place-${item.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      const marker = new maplibregl.Marker({ element: wrapper, anchor: "center" })
        .setLngLat([item.coords!.lon, item.coords!.lat])
        .setPopup(popup)
        .addTo(map);
      markers.current.set(item.id, { marker, dot });
    }
  }, [items]);

  useEffect(() => {
    markers.current.forEach(({ marker, dot }, id) => {
      const isActive = id === activeId;
      dot.style.transform = isActive ? "scale(1.35)" : "scale(1)";
      dot.style.boxShadow = isActive
        ? "0 0 0 5px rgba(185,154,101,.55)"
        : "0 0 0 3px rgba(185,154,101,.35)";
      const popup = marker.getPopup();
      if (popup) {
        if (isActive && !popup.isOpen()) marker.togglePopup();
        if (!isActive && popup.isOpen()) marker.togglePopup();
      }
    });
  }, [activeId]);

  const fly = (lat: number, lon: number, zoom = MAP_FLY_ZOOM) =>
    mapRef.current?.flyTo({ center: [lon, lat], zoom, duration: 1400 });

  const choose = (p: GeoPlace) => {
    const lat = Number(p.lat);
    const lon = Number(p.lon);
    const label = formatPlaceLabel(p);
    setStore({ worldSelectedPlaceId: p.place_id });
    setCenter({ lat, lon, name: label.split(",")[0] || p.name });
    const { s, n, w, e, span } = calcBoundsSpan(p.boundingbox);
    if (span > 1) mapRef.current?.fitBounds([[w, s], [e, n]], { padding: 40, duration: 1400 });
    else fly(lat, lon, MAP_DEFAULT_ZOOM);
  };

  const searchHere = () => {
    const c = mapRef.current?.getCenter();
    if (c) setCenter({ lat: c.lat, lon: c.lng, name: "this area" });
    else setCenter({ ...center, name: "this area" });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    if (!term) {
      setStore({ worldQuery: "", worldChoices: [], worldSelectedPlaceId: undefined });
      setGeoError(undefined);
      searchHere();
      return;
    }

    setStore({ worldQuery: term, worldChoices: [] });
    setGeoLoading(true);
    setGeoError(undefined);

    try {
      const results = await geocode(term);
      const unique = dedupePlaces(results, formatPlaceLabel);
      const allSettlements = unique.filter(isSettlement);
      const qLower = term.toLowerCase();
      const nameMatched = allSettlements.filter(
        (p) => p.name.toLowerCase().includes(qLower) || formatPlaceLabel(p).toLowerCase().includes(qLower)
      );
      const settlements = nameMatched.length > 0 ? nameMatched : allSettlements;

      if (settlements.length > 0) {
        setStore({ worldChoices: settlements });
        choose(settlements[0]);
        return;
      }

      const wiki = await getWikiSummary(term).catch(() => undefined);
      if (wiki?.coordinates) {
        const rev = await reverseGeocode(wiki.coordinates.lat, wiki.coordinates.lon).catch(() => undefined);
        const synthetic = buildSyntheticPlace(wiki.title, wiki.coordinates.lat, wiki.coordinates.lon, rev?.address);
        setStore({ worldChoices: [synthetic] });
        choose(synthetic);
      } else if (unique[0]) {
        setStore({ worldChoices: unique });
        choose(unique[0]);
      } else {
        setGeoError("No matching place found. Try a city or country name.");
      }
    } catch (err) {
      setGeoError(err instanceof Error ? err.message : "Place search failed");
    } finally {
      setGeoLoading(false);
    }
  };

  return {
    mapEl,
    query,
    setQuery,
    choices,
    selectedPlaceId,
    geoLoading,
    geoError,
    center,
    historicOnly,
    setHistoricOnly,
    activeId,
    setActiveId,
    mapMode,
    setMapMode,
    geo,
    items,
    choose,
    submit,
    searchHere,
    fly,
  };
}

type WorldContextValue = ReturnType<typeof useWorldThroughTime>;
const WorldContext = createContext<WorldContextValue | null>(null);

/** Provides shared World Through Time state to child components without prop drilling. */
export function WorldProvider({ children }: { children: ReactNode }) {
  const value = useWorldThroughTime();
  return createElement(WorldContext.Provider, { value }, children);
}

/** Reads shared World Through Time state inside WorldProvider. */
export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error("useWorld must be used inside WorldProvider");
  return ctx;
}
