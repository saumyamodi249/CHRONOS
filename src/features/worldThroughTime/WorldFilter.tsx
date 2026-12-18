import { LuSearch } from "react-icons/lu";
import Spinner from "../../components/common/Spinner";
import { formatPlaceLabel } from "../../services/api/nominatim";
import { useWorld } from "../../hooks/worldThroughTime";

export default function WorldFilter() {
  const { query, setQuery, submit, geoLoading, geoError, choices, selectedPlaceId, choose } = useWorld();

  return (
    <>
      <form onSubmit={submit} className="flex flex-col gap-3 md:max-w-2xl md:flex-row">
        <div className="relative flex-1">
          <LuSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-faint)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a city or country, e.g. Rome"
            aria-label="Search places"
            className="h-12 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] pl-11 pr-4 text-sm outline-none focus:border-[var(--theme-gold)]/60"
          />
        </div>
        <button className="h-12 rounded-[10px] bg-[var(--theme-gold)] px-7 text-xs font-semibold text-[var(--theme-on-gold)] hover:bg-[var(--theme-gold-soft)]">
          Go
        </button>
      </form>
      {geoLoading && <Spinner label="Finding place" />}
      {geoError && <p className="mt-3 text-sm text-[var(--theme-danger-text)]">{geoError}</p>}
      {choices.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
          {choices.map((c) => (
            <button
              key={c.place_id}
              onClick={() => choose(c)}
              className={`rounded-[10px] border px-3.5 py-1.5 transition ${
                selectedPlaceId === c.place_id
                  ? "border-[var(--theme-gold)] bg-[var(--theme-gold)]/15 text-[var(--theme-gold-soft)]"
                  : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-gold)] hover:text-[var(--theme-ink)]"
              }`}
            >
              {formatPlaceLabel(c)}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
