import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import { formatTimelineYear } from "../../../../utils/collectionsTimeline";

export default function CardDetail() {
  const t = usePersonalTimeline();
  const entry = t.selectedEntry;

  if (!entry) return null;

  return (
    <div className="relative z-10 my-4 flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 font-serif text-3xl font-semibold tabular-nums text-[#D8B979] sm:text-4xl">
        {formatTimelineYear(entry.year)}
      </div>
      <h3 className="mt-2 shrink-0 font-serif text-2xl font-medium leading-snug text-[var(--theme-ink)] sm:text-3xl">
        {entry.title}
      </h3>
      {entry.note && (
        <p className="mt-3 min-h-0 flex-1 max-w-3xl overflow-y-auto pr-1 text-sm leading-relaxed text-[var(--theme-muted)]">
          {entry.note}
        </p>
      )}
    </div>
  );
}
