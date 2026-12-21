import { createPortal } from "react-dom";
import { LuCheck, LuFolderPlus, LuPencil, LuSlidersHorizontal, LuTrash2, LuX } from "react-icons/lu";
import { useCollections, useManageCollectionsModal } from "../../../hooks/collections";

export default function ManageCollection() {
  const { setManageOpen } = useCollections();
  const m = useManageCollectionsModal();

  return (
    <>
      <button
        type="button"
        onClick={() => setManageOpen(true)}
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-3 text-xs font-medium text-[var(--theme-ink)] transition hover:border-[var(--theme-gold)]/45 hover:text-[var(--theme-gold-soft)] lg:px-4"
      >
        <LuSlidersHorizontal size={13} className="text-[var(--theme-gold)]" />
        <div>Manage</div>
      </button>

      {m.manageOpen &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--theme-bar-bg)] p-4 backdrop-blur-sm">
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Manage collections"
              className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--theme-border-strong)] bg-[var(--theme-card-bg)] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[var(--theme-border-subtle)] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-serif text-xl font-medium text-[var(--theme-ink)]">Manage collections</h2>
                  <div className="rounded-full border border-[var(--theme-gold)]/30 bg-[var(--theme-gold)]/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[var(--theme-gold-soft)]">
                    {m.collections.length}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {m.collections.length > 0 && (
                    <button
                      type="button"
                      onClick={m.toggleSelectMode}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        m.selectMode
                          ? "border-[var(--theme-gold)] bg-[var(--theme-gold)]/15 text-[var(--theme-gold-soft)]"
                          : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-gold)]/50 hover:text-[var(--theme-ink)]"
                      }`}
                    >
                      {m.selectMode ? "Cancel" : "Select"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={m.handleDiscard}
                    aria-label="Close modal"
                    className="rounded-lg p-1.5 text-[var(--theme-muted)] transition hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-ink)]"
                  >
                    <LuX size={16} />
                  </button>
                </div>
              </div>

              {/* Top Bar: Creator Bar or Select-All Bar (same height so modal never resizes) */}
              {m.selectMode && m.collections.length > 0 ? (
                <div className="border-b border-[var(--theme-border-subtle)] bg-[var(--theme-bg)]/40 px-5 py-3.5">
                  <div className="flex h-9 items-center justify-between">
                    <button
                      type="button"
                      onClick={m.toggleSelectAll}
                      className="flex items-center gap-2.5 text-xs font-medium text-[var(--theme-ink)] transition hover:text-[var(--theme-gold-soft)]"
                    >
                      <div
                        className={`flex h-4 w-4 items-center justify-center rounded-[4px] border transition ${
                          m.allSelected
                            ? "border-[var(--theme-gold)] bg-[var(--theme-gold)] text-[var(--theme-on-gold)]"
                            : "border-[var(--theme-border-strong)] bg-transparent"
                        }`}
                      >
                        {m.allSelected && <LuCheck size={11} strokeWidth={3} />}
                      </div>
                      <div>{m.allSelected ? "Deselect all" : "Select all"}</div>
                    </button>
                    <div className="text-[11px] tabular-nums text-[var(--theme-muted)]">
                      {m.selectedIds.length} selected
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={(e) => void m.handleCreate(e)} className="border-b border-[var(--theme-border-subtle)] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <input
                      value={m.newName}
                      onChange={(e) => m.setNewName(e.target.value)}
                      placeholder="New collection name..."
                      aria-label="New collection name"
                      className="h-9 min-w-0 flex-1 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)] outline-none focus:border-[var(--theme-gold)]/60"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--theme-gold)]/45 bg-[var(--theme-gold)]/15 px-3 text-xs font-medium text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-on-gold)]"
                    >
                      <LuFolderPlus size={13} />
                      <div>Add</div>
                    </button>
                  </div>
                  {m.newError && <div className="mt-2 text-[11px] text-[var(--theme-danger-text)]">{m.newError}</div>}
                </form>
              )}

              {/* Collection List */}
              <div className="max-h-72 space-y-2 overflow-y-auto px-5 py-3.5">
                {m.collections.length === 0 ? (
                  <div className="py-6 text-center text-xs text-[var(--theme-muted)]">
                    No collections yet. Create one above.
                  </div>
                ) : (
                  m.collections.map((c) => {
                    const count = m.saved.filter((r) => r.collectionIds.includes(c.id!)).length;
                    const isEditing = m.editingId === c.id;
                    const isConfirmingDelete = m.confirmDeleteId === c.id;

                    if (m.selectMode) {
                      const isSelected = m.selectedIds.includes(c.id!);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => m.toggleSelectId(c.id!)}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition ${
                            isSelected
                              ? "border-[var(--theme-gold)]/55 bg-[var(--theme-gold)]/10"
                              : "border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] hover:border-[var(--theme-border)]"
                          }`}
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <div
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition ${
                                isSelected
                                  ? "border-[var(--theme-gold)] bg-[var(--theme-gold)] text-[var(--theme-on-gold)]"
                                  : "border-[var(--theme-border-strong)] bg-transparent"
                              }`}
                            >
                              {isSelected && <LuCheck size={11} strokeWidth={3} />}
                            </div>
                            <div className="truncate text-xs font-medium text-[var(--theme-ink)]">{c.name}</div>
                            <div className="rounded-full bg-[var(--theme-hover-fill)] px-2 py-0.5 text-[11px] tabular-nums text-[var(--theme-muted)]">
                              {count}
                            </div>
                          </div>
                        </button>
                      );
                    }

                    if (isConfirmingDelete) {
                      return (
                        <div
                          key={c.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[var(--theme-danger-border)] bg-[var(--theme-danger-bg)] px-3.5 py-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-semibold text-[var(--theme-ink)]">Delete &ldquo;{c.name}&rdquo;?</div>
                            <div className="mt-0.5 text-[11px] text-[var(--theme-danger-text)]">Saved items stay safe in All.</div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                void m.removeCollection(c.id!);
                                m.setConfirmDeleteId(null);
                              }}
                              className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => m.setConfirmDeleteId(null)}
                              className="rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-bg)] px-3 py-1.5 text-xs font-medium text-[var(--theme-ink-soft)] transition hover:text-[var(--theme-ink)]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      );
                    }

                    if (isEditing) {
                      return (
                        <form
                          key={c.id}
                          onSubmit={(e) => void m.handleRowRename(e, c.id!)}
                          className="flex items-center gap-2 rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] p-2"
                        >
                          <input
                            value={m.draft}
                            onChange={(e) => m.setDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Escape") {
                                e.stopPropagation();
                                m.setEditingId(null);
                              }
                            }}
                            autoFocus
                            aria-label={`Rename ${c.name}`}
                            className="h-9 min-w-0 flex-1 rounded-lg border border-[var(--theme-gold)]/55 bg-[var(--theme-bg)] px-3 text-xs text-[var(--theme-ink)] outline-none"
                          />
                          <button
                            type="submit"
                            className="h-9 shrink-0 rounded-lg bg-[var(--theme-gold)] px-3.5 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)]"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => m.setEditingId(null)}
                            className="h-9 shrink-0 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-3 text-xs font-medium text-[var(--theme-ink-soft)] transition hover:text-[var(--theme-ink)]"
                          >
                            Cancel
                          </button>
                        </form>
                      );
                    }

                    return (
                      <div
                        key={c.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] px-3.5 py-2.5"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <div className="truncate text-xs font-medium text-[var(--theme-ink)]">{c.name}</div>
                          <div className="rounded-full bg-[var(--theme-hover-fill)] px-2 py-0.5 text-[11px] tabular-nums text-[var(--theme-muted)]">
                            {count}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            aria-label={`Edit ${c.name}`}
                            onClick={() => {
                              m.setConfirmDeleteId(null);
                              m.setEditingId(c.id!);
                              m.setDraft(c.name);
                            }}
                            className="rounded-lg p-1.5 text-[var(--theme-muted)] transition hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-gold-soft)]"
                          >
                            <LuPencil size={13} />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${c.name}`}
                            onClick={() => {
                              m.setEditingId(null);
                              m.setConfirmDeleteId(c.id!);
                            }}
                            className="rounded-lg p-1.5 text-[var(--theme-muted)] transition hover:bg-[var(--theme-danger-bg)] hover:text-[var(--theme-danger-text)]"
                          >
                            <LuTrash2 size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Functional Footer */}
              <div className="flex items-center justify-between gap-3 border-t border-[var(--theme-border-subtle)] bg-[var(--theme-bg)]/60 px-5 py-3.5">
                {m.selectMode && m.selectedIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => void m.deleteSelected()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-red-500 px-3.5 text-xs font-semibold text-white transition hover:bg-red-600"
                  >
                    <LuTrash2 size={13} />
                    <div>Delete ({m.selectedIds.length})</div>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={m.emptyCollections.length === 0}
                    onClick={() => void m.clearEmptyCollections()}
                    className="inline-flex h-9 items-center rounded-lg border border-[var(--theme-border)] px-3 text-xs font-medium text-[var(--theme-muted)] transition hover:border-[var(--theme-danger-border)] hover:bg-[var(--theme-danger-bg)] hover:text-[var(--theme-danger-text)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Clear empty ({m.emptyCollections.length})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void m.handleSaveAndClose()}
                  className="inline-flex h-9 items-center rounded-lg bg-[var(--theme-gold)] px-4 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)]"
                >
                  Save &amp; Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
