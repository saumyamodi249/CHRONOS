import type { ReactNode } from "react";
import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import { formatTimelineYear } from "../../../../utils/collectionsTimeline";

export default function Card({ children }: { children: ReactNode }) {
  const t = usePersonalTimeline();
  const entry = t.selectedEntry;

  if (!entry) return null;

  return (
    <div className="space-y-6 transition-all duration-200">
      <div className="relative mx-auto flex h-[380px] max-w-4xl flex-col justify-between overflow-hidden rounded-3xl border border-[#C8A96E]/30 bg-gradient-to-br from-[#141317] via-[#121216] to-[#0D0C0B] p-8 transition-all duration-300 sm:h-[410px] sm:p-12">
        {/* Background watermark */}
        {entry.year !== null && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 right-4 select-none whitespace-nowrap font-serif text-[72px] font-bold leading-none tabular-nums text-[#C8A96E]/[0.06] sm:-bottom-6 sm:right-6 sm:text-[135px]"
          >
            {formatTimelineYear(entry.year)}
          </div>
        )}

        {/* Top row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8B979]">
            {entry.badge}
          </div>

          <div className="text-xs tabular-nums text-[var(--theme-muted)]">
            {t.selectedIndex + 1} / {t.entries.length}
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}
