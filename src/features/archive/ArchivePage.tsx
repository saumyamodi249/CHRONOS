import { useState, type FormEvent } from "react";
import { LuSearch } from "react-icons/lu";
import { PageHeader, Chip, CardSkeletons, EmptyState, ErrorState, Pager } from "../../components/common/ui";
import { ItemGrid } from "../../components/cards/ItemCard";
import { useLocSearch, useMetSearch, useEuropeanaSearch, useCommonsSearch } from "../../services/queries";
import { EUROPEANA_KEY } from "../../services/api/europeana";
import { useExplorerStore } from "../../store/useExplorerStore";

type Source = "loc" | "met" | "europeana" | "commons";

const SOURCES: { id: Source; label: string }[] = [
  { id: "loc", label: "All Library of Congress" },
  { id: "met", label: "The Met" },
  { id: "europeana", label: "Europeana" },
  { id: "commons", label: "Wikimedia Commons" },
];
const PER_PAGE = 24;

export default function ArchivePage() {
  const { archiveSource: source, archiveQ: q, archiveFrom, archiveTo, archivePage: page, set } = useExplorerStore();
  const [input, setInput] = useState(q);
  const [fromIn, setFromIn] = useState(archiveFrom);
  const [toIn, setToIn] = useState(archiveTo);

  const range = {
    from: archiveFrom && !Number.isNaN(Number(archiveFrom)) ? Number(archiveFrom) : undefined,
    to: archiveTo && !Number.isNaN(Number(archiveTo)) ? Number(archiveTo) : undefined,
  };

  const common = { q, page, from: range.from, to: range.to, perPage: PER_PAGE };
  const loc = useLocSearch({ ...common, enabled: source === "loc" });
  const met = useMetSearch({ ...common, perPage: 20, enabled: source === "met" });
  const eu = useEuropeanaSearch({ ...common, enabled: source === "europeana" });
  const commons = useCommonsSearch(q, source === "commons", PER_PAGE, range.from, range.to, page);

  const active = { loc, met, europeana: eu, commons }[source];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    set({ archiveQ: input.trim(), archiveFrom: fromIn.trim(), archiveTo: toIn.trim(), archivePage: 1 });
  };

  return (
    <>
      <PageHeader eyebrow="Archive" title="A visual library of the past." description="Photographs, maps, manuscripts, paintings and objects from public collections, each with its source and licence.">
        <div className="flex flex-wrap gap-2">
          {SOURCES.map((s) => <Chip key={s.id} active={source === s.id} onClick={() => set({ archiveSource: s.id, archivePage: 1 })}>{s.label}</Chip>)}
        </div>
        <form onSubmit={submit} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
          <div className="relative md:col-span-2 lg:col-span-1">
            <LuSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-faint)]" />
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search the archive, e.g. Taj Mahal" aria-label="Search the archive" className="h-12 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] pl-11 pr-4 text-sm outline-none focus:border-[var(--theme-gold)]/60" />
          </div>
          <input value={fromIn} onChange={(e) => setFromIn(e.target.value)} inputMode="numeric" placeholder="From year, e.g. 1850" aria-label="From year" className="h-12 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-4 text-sm outline-none focus:border-[var(--theme-gold)]/60" />
          <input value={toIn} onChange={(e) => setToIn(e.target.value)} inputMode="numeric" placeholder="To year, e.g. 1950" aria-label="To year" className="h-12 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-4 text-sm outline-none focus:border-[var(--theme-gold)]/60" />
          <button className="h-12 rounded-[10px] bg-[var(--theme-gold)] px-8 text-xs font-semibold text-[var(--theme-on-gold)] hover:bg-[var(--theme-gold-soft)] md:col-span-2 lg:col-span-1">Search</button>
        </form>
      </PageHeader>

      <div className="pt-8">
        {source === "europeana" && !EUROPEANA_KEY ? (
          <EmptyState title="Europeana is switched off" hint="Add a free key as VITE_EUROPEANA_KEY in your .env file and restart the dev server." />
        ) : active.isLoading ? <CardSkeletons count={8} /> : active.error ? (
          <ErrorState error={active.error} onRetry={() => active.refetch()} />
        ) : (active.data?.items.length ?? 0) === 0 ? (
          <EmptyState title="No records with images found" hint="Try a simpler word, remove the year range, or switch source." />
        ) : (
          <>
            <ItemGrid items={active.data!.items} />
            <Pager page={page} onPage={(p) => set({ archivePage: p })} hasMore={active.data!.hasMore} total={active.data!.total} />
          </>
        )}
      </div>
    </>
  );
}
