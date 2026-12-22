import SelectMenu from "../../../components/common/SelectMenu";
import { useCollections } from "../../../hooks/collections";
import { COLLECTION_SORT_OPTIONS } from "../../../hooks/collectionsSaved";
import type { CollectionsSort } from "../../../types/collectionsSaved";

export default function SortCollection() {
  const c = useCollections();

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 md:flex-none">
      <div className="shrink-0 whitespace-nowrap text-xs text-[var(--theme-muted)]">Sort by:</div>
      <SelectMenu
        value={c.sortBy}
        onChange={(v) => c.setSortBy(v as CollectionsSort)}
        options={COLLECTION_SORT_OPTIONS}
        ariaLabel="Sort saved items"
        className="h-10 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-3 text-xs font-medium transition hover:border-[var(--theme-gold)]/45 md:min-w-[165px] lg:min-w-[180px] lg:px-3.5"
      />
    </div>
  );
}
