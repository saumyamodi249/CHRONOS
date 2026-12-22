import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";

export default function Columns() {
  const t = usePersonalTimeline();

  return (
    <div className="flex h-48 items-end gap-2.5 overflow-x-auto pb-1">
      {t.buckets.map((b) => {
        const count = b.items.length;
        const heightPct = Math.max(22, Math.round((count / t.maxBucketCount) * 100));
        const active = t.selectedCentury === b.bucket;

        return (
          <button
            key={b.bucket}
            type="button"
            onClick={() => t.toggleCentury(b.bucket)}
            className="group flex min-w-[78px] shrink-0 flex-col items-center gap-1.5 text-center"
          >
            <div
              className={`text-[11px] font-medium tabular-nums ${
                active ? "text-[#D8B979]" : "text-[var(--theme-muted)]"
              }`}
            >
              {count}
            </div>
            <div className="flex h-32 w-8 items-end justify-center">
              <div
                style={{ height: `${heightPct}%` }}
                className={`w-full rounded-t-md transition-all duration-200 ${
                  active
                    ? "bg-[#D8B979] shadow-[0_0_20px_rgba(216,185,121,0.35)]"
                    : "bg-[#C8A96E]/30 group-hover:bg-[#C8A96E]/65"
                }`}
              />
            </div>
            <div
              className={`whitespace-nowrap text-[10px] tabular-nums ${
                active ? "font-semibold text-[#D8B979]" : "text-[var(--theme-muted)]"
              }`}
            >
              {b.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
