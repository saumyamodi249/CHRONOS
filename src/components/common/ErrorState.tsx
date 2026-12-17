import { LuTriangleAlert } from "react-icons/lu";
import type { ErrorStateProps } from "../../types/common";

export default function ErrorState({ title = "This source could not be reached", error, onRetry }: ErrorStateProps) {
  const msg = error instanceof Error ? error.message : undefined;
  return (
    <div className="flex flex-col items-center rounded-lg border border-[var(--theme-danger-border)] bg-[var(--theme-danger-bg)] px-6 py-12 text-center" role="alert">
      <LuTriangleAlert size={24} className="mb-3 text-[var(--theme-danger-text)]" strokeWidth={1.5} />
      <p className="font-serif text-2xl font-medium text-[var(--theme-ink)]">{title}</p>
      {msg && <p className="mt-2 max-w-md text-xs text-[var(--theme-muted)]">{msg}</p>}
      {onRetry && (
        <button onClick={onRetry} className="mt-5 rounded-[10px] border border-[var(--theme-gold)]/50 px-5 py-2.5 text-xs font-medium text-[var(--theme-gold)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">
          Try again
        </button>
      )}
    </div>
  );
}
