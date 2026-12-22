import { LuInfo, LuLocateFixed } from "react-icons/lu";
import { useWorld } from "../../hooks/worldThroughTime";

const modeBtn = (active: boolean) =>
  `rounded-[10px] px-3.5 py-1.5 transition ${
    active
      ? "bg-gold font-semibold text-bg"
      : "font-medium text-muted hover:text-ink"
  }`;

export default function WorldMap() {
  const { mapEl, mapMode, setMapMode, searchHere } = useWorld();

  return (
    <div className="relative lg:col-span-3">
      <div ref={mapEl} className="h-64 overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] md:h-80 lg:h-96" />
      <button
        onClick={searchHere}
        className="absolute left-4 top-4 flex items-center gap-2 rounded-[10px] border border-gold/40 bg-bg/90 px-4 py-2 text-xs font-medium text-gold-soft backdrop-blur hover:bg-gold hover:text-bg"
      >
        <LuLocateFixed size={14} /> Search this area
      </button>

      <div className="absolute bottom-4 left-4 flex overflow-hidden rounded-[10px] border border-[var(--theme-border-strong)] bg-bg/90 text-xs backdrop-blur">
        <button onClick={() => setMapMode("satellite")} className={modeBtn(mapMode === "satellite")}>
          Satellite
        </button>
        <button onClick={() => setMapMode("map")} className={modeBtn(mapMode === "map")}>
          Map
        </button>
      </div>

      <div className="group absolute bottom-4 right-4">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-[10px] border border-[var(--theme-border-strong)] bg-bg/90 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur transition hover:border-gold/40 hover:text-ink focus:text-ink"
        >
          <div>Sources &amp; Attributions</div>
          <LuInfo size={13} />
        </button>
        <div className="pointer-events-none absolute bottom-full right-0 z-20 mb-2 w-64 rounded-lg border border-gold/30 bg-surface/95 p-3 text-xs leading-5 text-muted opacity-0 shadow-xl backdrop-blur transition group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 md:w-80">
          Articles sourced from Wikipedia. Place information provided by OpenStreetMap. Satellite images Â© Esri. Map data Â© OpenStreetMap contributors.
        </div>
      </div>
    </div>
  );
}
