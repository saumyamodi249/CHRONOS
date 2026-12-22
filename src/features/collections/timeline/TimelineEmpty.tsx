import { usePersonalTimeline } from "../../../hooks/collectionTimeline";

export default function TimelineEmpty() {
  const t = usePersonalTimeline();

  if (t.entries.length > 0) return null;

  return (
    <div className="rounded-2xl border border-dashed border-white/[0.14] bg-[#0C0C0F] px-6 py-14 text-center">
      <div className="font-serif text-2xl font-medium text-[var(--theme-ink)]">Your timeline is empty</div>
      <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[var(--theme-muted)]">
        Bookmark historical discoveries with dates from Discover, Archive, or Timeline to chart your personal chronology.
      </p>
    </div>
  );
}
