import { LuSearchX } from "react-icons/lu";
import type { EmptyStateProps } from "../../types/common";

export default function EmptyState({ title, hint }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-[var(--theme-border)] px-6 py-14 text-center">
      <LuSearchX size={26} className="mb-4 text-gold" strokeWidth={1.4} />
      <p className="font-serif text-2xl font-medium text-ink">{title}</p>
      {hint && <p className="mt-2 max-w-md text-sm text-muted">{hint}</p>}
    </div>
  );
}
