import { LuPlus } from "react-icons/lu";
import EmptyState from "../../../../components/common/EmptyState";
import { useCollectionFolder } from "../../../../hooks/collectionsSaved";
import AddSavedItemsModal from "./AddSavedItemsModal";
import CardDetail from "./CardDetail";

export default function CardDetailList() {
  const f = useCollectionFolder();

  return (
    <>
      <div className="pt-8">
        {!f.isAll && !f.activeCollection ? (
          <div className="rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] px-6 py-12 text-center">
            <EmptyState
              title="Collection not found"
              hint="This folder may have been renamed or deleted."
            />
          </div>
        ) : f.folderItems.length === 0 ? (
          <div className="rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] px-6 py-12 text-center">
            <EmptyState
              title={
                f.activeCollection
                  ? `"${f.activeCollection.name}" has no items yet`
                  : "No saved items yet"
              }
              hint={
                f.activeCollection
                  ? "Add discoveries from your saved items directly into this collection."
                  : "Use the bookmark on any card to save it here."
              }
            />
            {f.activeCollection && f.savedCount > 0 && (
              <button
                type="button"
                onClick={() => f.setPickerOpen(true)}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--theme-gold)]/45 bg-[var(--theme-gold)]/15 px-4 text-xs font-semibold text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-on-gold)]"
              >
                <LuPlus size={14} />
                <div>Add saved items</div>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {f.folderItems.map((r) => (
              <CardDetail key={r.id} record={r} />
            ))}
          </div>
        )}
      </div>

      {f.activeCollection && (
        <AddSavedItemsModal collectionId={f.activeCollection.id!} collectionName={f.activeCollection.name} />
      )}

      {f.toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-xl border border-[var(--theme-gold)]/45 bg-[var(--theme-card-bg)]/95 px-4 py-2.5 text-xs font-medium text-[var(--theme-gold-soft)] shadow-2xl backdrop-blur-md"
        >
          {f.toast}
        </div>
      )}
    </>
  );
}
