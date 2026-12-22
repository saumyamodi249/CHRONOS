import EmptyState from "../../../components/common/EmptyState";
import { useCollectionsSaved } from "../../../hooks/collectionsSaved";
import CardGrid2X2 from "./CardGrid2X2";
import ManageCollection from "./ManageCollection";
import NewCollection from "./NewCollection";
import SortCollection from "./SortCollection";

export default function CollectionsAll3() {
  const s = useCollectionsSaved();

  return (
    <>
      <div className="mb-8 flex flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <NewCollection />
          <div className="flex w-full items-center gap-2.5 md:w-auto md:shrink-0 md:gap-3 lg:gap-4">
            <SortCollection />
            <ManageCollection />
          </div>
        </div>
      </div>

      {s.saved.length === 0 && s.collections.length === 0 ? (
        <div className="rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] px-6 py-12 text-center">
          <EmptyState
            title="No saved items yet"
            hint="Use the bookmark on any card to save it here, then group it into collections."
          />
        </div>
      ) : !s.showAllCard && s.visibleCollections.length === 0 ? (
        <div className="rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] px-6 py-12 text-center">
          <EmptyState
            title={`No collections matching "${s.collectionSearch.trim()}"`}
            hint="Try a different search term or clear the collection search."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {s.showAllCard && (
            <CardGrid2X2
              title="All Saved"
              items={s.shown}
              isAll
              onClick={s.openAllSaved}
            />
          )}
          {s.visibleCollections.map((c) => (
            <CardGrid2X2
              key={c.id}
              title={c.name}
              items={s.saved.filter((r) => r.collectionIds.includes(c.id!))}
              onClick={() => s.openCollection(c.name)}
            />
          ))}
        </div>
      )}
    </>
  );
}
