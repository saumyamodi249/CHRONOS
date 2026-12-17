import type { CardSkeletonsProps } from "../../types/common";

function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-lg border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]">
      <div className="h-44 bg-[var(--theme-hover-fill)]" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-[var(--theme-hover-fill)]" />
        <div className="h-5 w-4/5 rounded bg-[var(--theme-hover-fill)]" />
        <div className="h-3 w-full rounded bg-[var(--theme-hover-fill)]" />
      </div>
    </div>
  );
}

export default function CardSkeletons({ count = 8 }: CardSkeletonsProps) {
  const items = Array(count).fill(0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:grid-cols-4" aria-hidden>
      {items.map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
