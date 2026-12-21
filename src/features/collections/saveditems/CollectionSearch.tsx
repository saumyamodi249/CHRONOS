import { LuSearch } from "react-icons/lu";
import { useCollections } from "../../../hooks/collections";

export default function CollectionSearch() {
  const c = useCollections();

  if (c.tab !== "saved") return null;

  return (
    <div className="mb-5 flex h-10 w-full items-center gap-2 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3.5 sm:w-80 md:mb-6 md:w-96">
      <LuSearch size={14} className="shrink-0 text-[var(--theme-muted)]" />
      <input
        type="search"
        value={c.collectionSearch}
        onChange={(e) => c.setCollectionSearch(e.target.value)}
        placeholder="Search collections..."
        aria-label="Search collections"
        className="h-8 min-w-0 flex-1 bg-transparent text-xs text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)] outline-none"
      />
    </div>
  );
}

