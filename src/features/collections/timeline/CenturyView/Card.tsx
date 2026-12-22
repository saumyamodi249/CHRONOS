import type { ReactNode } from "react";
import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";

export default function Card({ children }: { children: ReactNode }) {
  const t = usePersonalTimeline();

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0C0C0F] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-base font-semibold text-[var(--theme-ink)] sm:text-lg">
            200-Year Epoch Density
          </div>
          <div className="mt-1 text-xs text-[var(--theme-muted)] sm:text-sm">
            Click any bar to filter milestones by that 200-year span.
          </div>
        </div>

        {t.selectedCentury !== null ? (
          <button
            type="button"
            onClick={t.clearCenturyFilter}
            className="text-xs font-medium text-[#D8B979] underline underline-offset-4 transition hover:text-[#C8A96E]"
          >
            Clear filter
          </button>
        ) : (
          <div className="text-xs text-[var(--theme-muted)]">Showing all centuries</div>
        )}
      </div>

      {children}
    </div>
  );
}
