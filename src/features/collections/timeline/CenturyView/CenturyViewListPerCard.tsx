import type { TimelineEntry } from "../../../../types/collectionsTimeline";
import { formatTimelineYear } from "../../../../utils/collectionsTimeline";

export default function CenturyViewListPerCard({ entry }: { entry: TimelineEntry }) {
  return (
    <article className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 transition-all duration-200 hover:bg-[#19191F]">
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] tabular-nums text-[#D8B979]">
        {entry.badge} · {formatTimelineYear(entry.year)}
      </div>

      <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[var(--theme-ink)]">
        {entry.title}
      </h3>
      {entry.note && (
        <p className="mt-2.5 max-h-24 overflow-y-auto pr-1 text-sm leading-relaxed text-[var(--theme-muted)]">
          {entry.note}
        </p>
      )}
    </article>
  );
}
