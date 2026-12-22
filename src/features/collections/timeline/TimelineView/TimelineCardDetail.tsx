import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import { formatTimelineYear } from "../../../../utils/collectionsTimeline";

export default function TimelineCardDetail() {
  const t = usePersonalTimeline();
  const selected = t.selectedEntry;

  if (!selected) return null;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-start justify-between gap-3">
        <div className="font-serif text-3xl font-semibold tabular-nums text-[#D8B979] sm:text-4xl">
          {formatTimelineYear(selected.year)}
        </div>

        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8B979]">
          {selected.badge}
        </div>
      </div>

      <h3 className="mt-4 shrink-0 font-serif text-2xl font-medium leading-snug text-[var(--theme-ink)] sm:text-3xl">
        {selected.title}
      </h3>
      {selected.note && (
        <p className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-[var(--theme-muted)]">
          {selected.note}
        </p>
      )}
    </div>
  );
}
