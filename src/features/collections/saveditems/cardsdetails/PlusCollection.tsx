import { createPortal } from "react-dom";
import { LuCheck, LuX } from "react-icons/lu";
import { useCollectionsBentoCard } from "../../../../hooks/collections";
import type { CollectionsBentoCardProps } from "../../../../types/collections";

export default function PlusCollection({ record }: CollectionsBentoCardProps) {
  const b = useCollectionsBentoCard(record);

  if (!b.modalOpen) return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) b.closeModal();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--theme-bar-bg)] p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Collections"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--theme-border-strong)] bg-[var(--theme-card-bg)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--theme-border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="font-serif text-xl font-medium text-[var(--theme-ink)]">Collections</h2>
            <div className="rounded-full border border-[var(--theme-gold)]/30 bg-[var(--theme-gold)]/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[var(--theme-gold-soft)]">
              {b.assigned.length} selected
            </div>
          </div>
          <button
            type="button"
            onClick={b.closeModal}
            aria-label="Close"
            className="rounded-lg p-1.5 text-[var(--theme-muted)] transition hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-ink)]"
          >
            <LuX size={16} />
          </button>
        </div>

        {b.collections.length > 0 && (
          <div className="flex items-center justify-between border-b border-[var(--theme-border-subtle)] bg-[var(--theme-bg)]/40 px-5 py-2">
            <button
              type="button"
              disabled={b.assigned.length === b.collections.length}
              onClick={() => void b.selectAll()}
              className="text-xs font-medium text-[var(--theme-gold-soft)] transition hover:text-[var(--theme-gold)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Select all
            </button>
            <button
              type="button"
              disabled={b.assigned.length === 0}
              onClick={() => void b.clearAll()}
              className="text-xs font-medium text-[var(--theme-muted)] transition hover:text-[var(--theme-danger-text)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="max-h-64 space-y-1 overflow-y-auto p-3">
          {b.collections.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-[var(--theme-muted)]">No collections yet.</div>
          ) : (
            b.collections.map((c) => {
              const checked = record.collectionIds.includes(c.id!);
              const count = b.saved.filter((r) => r.collectionIds.includes(c.id!)).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => void b.setMembership(c.id!, !checked)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition hover:bg-[var(--theme-hover-fill)]"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded border transition ${
                        checked
                          ? "border-[var(--theme-gold)] bg-[var(--theme-gold)] text-[var(--theme-on-gold)]"
                          : "border-[var(--theme-border-strong)] bg-transparent"
                      }`}
                    >
                      {checked && <LuCheck size={11} strokeWidth={3} />}
                    </div>
                    <div className={checked ? "font-medium text-[var(--theme-gold-soft)]" : "text-[var(--theme-ink)]"}>{c.name}</div>
                  </div>
                  <div className="text-[11px] tabular-nums text-[var(--theme-muted)]">{count}</div>
                </button>
              );
            })
          )}
        </div>

        <form onSubmit={(e) => void b.handleQuickAssign(e)} className="flex items-center gap-2 border-t border-[var(--theme-border-subtle)] p-4">
          <input
            value={b.quickName}
            onChange={(e) => b.setQuickName(e.target.value)}
            placeholder="New & auto-assign..."
            aria-label="New and auto-assign collection"
            className="h-9 min-w-0 flex-1 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)] outline-none focus:border-[var(--theme-gold)]/60"
          />
          <button
            type="submit"
            className="h-9 shrink-0 rounded-xl bg-[var(--theme-gold)]/20 px-4 text-xs font-medium text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-on-gold)]"
          >
            Add
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
