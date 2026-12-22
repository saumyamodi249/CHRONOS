import { createPortal } from "react-dom";
import { LuCheck, LuPlus, LuX } from "react-icons/lu";
import SafeImage from "../../../../components/common/SafeImage";
import { useAddSavedItemsModal } from "../../../../hooks/collectionsSaved";
import type { AddSavedItemsModalProps } from "../../../../types/collectionsSaved";
import ClearAll from "./ClearAll";
import SelectAll from "./SelectAll";

export default function AddSavedItemsModal({ collectionId, collectionName }: AddSavedItemsModalProps) {
  const p = useAddSavedItemsModal(collectionId);

  if (!p.pickerOpen) return null;

  return createPortal(
    <div
      onClick={p.closePicker}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--theme-bar-bg)] p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Add saved items to ${collectionName}`}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--theme-border-strong)] bg-[var(--theme-card-bg)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--theme-border-subtle)] px-5 py-4">
          <div>
            <h2 className="font-serif text-xl font-medium text-[var(--theme-ink)]">Add to {collectionName}</h2>
            <p className="mt-0.5 text-xs text-[var(--theme-muted)]">Select saved discoveries to include in this collection.</p>
          </div>
          <button
            type="button"
            onClick={p.closePicker}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[var(--theme-muted)] transition hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-ink)]"
          >
            <LuX size={16} />
          </button>
        </div>

        {p.available.length > 0 && (
          <div className="flex items-center justify-between border-b border-[var(--theme-border-subtle)] bg-[var(--theme-bg)]/40 px-5 py-2">
            <SelectAll disabled={p.pickerSelected.length === p.available.length} onClick={p.selectAll} />
            <ClearAll disabled={p.pickerSelected.length === 0} onClick={p.clearAll} />
          </div>
        )}

        <div className="max-h-80 space-y-2 overflow-y-auto px-5 py-4">
          {p.available.length === 0 ? (
            <div className="py-6 text-center text-xs text-[var(--theme-muted)]">
              No saved discoveries available to add yet. Bookmark items from Discover, Archive, or Timeline first.
            </div>
          ) : (
            p.available.map((r) => {
              const checked = p.pickerSelected.includes(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => p.togglePickerItem(r.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                    checked
                      ? "border-[var(--theme-gold)]/45 bg-[var(--theme-gold)]/[0.08]"
                      : "border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] hover:border-[var(--theme-border)]"
                  }`}
                >
                  <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-[var(--theme-bg)]">
                    <SafeImage src={r.item.imageUrl} alt={r.item.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-serif text-base font-medium text-[var(--theme-ink)]">{r.item.title}</div>
                    <div className="mt-0.5 text-[11px] uppercase tracking-wider text-[var(--theme-muted)]">
                      {r.item.type}
                      {r.item.date ? ` · ${r.item.date}` : ""}
                    </div>
                  </div>
                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition ${
                      checked
                        ? "border-[var(--theme-gold)] bg-[var(--theme-gold)] text-[var(--theme-on-gold)]"
                        : "border-[var(--theme-border-strong)] bg-transparent"
                    }`}
                  >
                    {checked && <LuCheck size={12} strokeWidth={3} />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--theme-border-subtle)] bg-[var(--theme-bg)]/60 px-5 py-3.5">
          <div className="text-xs tabular-nums text-[var(--theme-muted)]">{p.pickerSelected.length} selected</div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={p.closePicker}
              className="h-9 rounded-lg border border-[var(--theme-border)] px-3.5 text-xs text-[var(--theme-muted)] hover:text-[var(--theme-ink)]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={p.pickerSelected.length === 0}
              onClick={() => void p.applyPickerItems()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--theme-gold)] px-4 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <LuPlus size={13} />
              <div>Add selected</div>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
