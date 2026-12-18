import { LuFolderPlus, LuTrash2 } from "react-icons/lu";
import Tabs from "../../components/common/Tabs";
import EmptyState from "../../components/common/EmptyState";
import ItemCard from "../../components/cards/ItemCard";
import { useCollections } from "../../hooks/collections";

export default function CollectionsSaved() {
  const { saved, collections, shown, filter, setFilter, name, setName, addCollection, removeCollection, setMembership } =
    useCollections();

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <Tabs active={filter === "all"} onClick={() => setFilter("all")}>All</Tabs>
        {collections.map((c) => (
          <div key={c.id} className="inline-flex items-center gap-1">
            <Tabs active={filter === c.id} onClick={() => setFilter(c.id!)}>{c.name}</Tabs>
            <button
              aria-label={`Delete collection ${c.name}`}
              onClick={() => void removeCollection(c.id!)}
              className="rounded-[10px] p-1 text-[var(--theme-faint)] hover:text-[var(--theme-danger-text)]"
            >
              <LuTrash2 size={13} />
            </button>
          </div>
        ))}
        <form onSubmit={addCollection} className="flex w-full items-center gap-2 md:ml-2 md:w-auto">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New collection"
            aria-label="New collection name"
            className="h-9 flex-1 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3 text-xs outline-none focus:border-[var(--theme-gold)]/60 md:w-40 md:flex-none"
          />
          <button
            aria-label="Create collection"
            className="flex h-9 items-center gap-1 rounded-[10px] border border-[var(--theme-gold)]/50 px-3 text-xs text-[var(--theme-gold-soft)] hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]"
          >
            <LuFolderPlus size={14} />
          </button>
        </form>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title={saved.length ? "Nothing in this collection yet" : "No saved items yet"}
          hint="Use the bookmark on any card to save it here, then group it into collections."
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {shown.map((r) => (
            <div key={r.id}>
              <ItemCard item={r.item} />
              {collections.length > 0 && (
                <details className="mt-2 text-xs text-[var(--theme-muted)]">
                  <summary className="cursor-pointer py-1 hover:text-[var(--theme-gold-soft)]">Add to collections</summary>
                  <div className="mt-1 space-y-1 rounded border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] p-3">
                    {collections.map((c) => (
                      <label key={c.id} className="flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          className="accent-[var(--theme-gold)]"
                          checked={r.collectionIds.includes(c.id!)}
                          onChange={(e) => void setMembership(r.id, c.id!, e.target.checked)}
                        />
                        {c.name}
                      </label>
                    ))}
                  </div>
                </details>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
