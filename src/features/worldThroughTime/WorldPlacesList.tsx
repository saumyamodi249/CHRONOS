import { Link } from "react-router-dom";
import Spinner from "../../components/common/Spinner";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";
import SafeImage from "../../components/common/SafeImage";
import SaveButton from "../../components/common/SaveButton";
import { linkFor } from "../../components/cards/ItemCard";
import { useWorld } from "../../hooks/worldThroughTime";

export default function WorldPlacesList() {
  const { center, historicOnly, setHistoricOnly, geo, items, activeId, setActiveId, fly } = useWorld();

  return (
    <div className="flex max-h-80 flex-col md:max-h-96 lg:col-span-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-serif text-2xl font-medium text-[var(--theme-ink)]">Near {center.name}</p>
        <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--theme-muted)]">
          <input
            type="checkbox"
            checked={historicOnly}
            onChange={(e) => setHistoricOnly(e.target.checked)}
            className="accent-[var(--theme-gold)]"
          />
          Historic sites only
        </label>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {geo.isLoading ? (
          <Spinner label="Loading nearby articles" />
        ) : geo.error ? (
          <ErrorState error={geo.error} onRetry={() => geo.refetch()} />
        ) : items.length === 0 ? (
          <EmptyState
            title="No sites found here"
            hint="Turn off “Historic sites only”, pan the map, and press “Search this area”."
          />
        ) : (
          items.map((item) => (
            <div
              id={`place-${item.id}`}
              key={item.id}
              className={`relative flex gap-4 rounded-lg border p-3 transition ${
                activeId === item.id
                  ? "border-[var(--theme-gold)]/60 bg-[var(--theme-gold)]/[0.05]"
                  : "border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]"
              }`}
            >
              <button
                onClick={() => {
                  setActiveId(item.id);
                  fly(item.coords!.lat, item.coords!.lon);
                }}
                className="shrink-0"
              >
                <SafeImage src={item.imageUrl} alt={item.title} className="h-20 w-24 rounded object-cover" />
              </button>
              <div className="min-w-0 flex-1 pr-8">
                <Link
                  to={linkFor(item, "/world-through-time")}
                  state={item.sourceId === "wikipedia" ? { wikiTitle: item.id.replace(/^wiki:/, "") } : undefined}
                  className="font-serif text-lg font-medium leading-tight text-[var(--theme-ink)] hover:text-[var(--theme-gold-soft)]"
                >
                  {item.title}
                </Link>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--theme-muted)]">
                  {item.description || `Historic site near ${center.name} · Wikipedia`}
                </p>
              </div>
              <div className="absolute right-2 top-2">
                <SaveButton item={item} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
