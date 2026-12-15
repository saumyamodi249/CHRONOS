import { useState, type FormEvent } from "react";
import { PageHeader, Chip, CardSkeletons, EmptyState, ErrorState, Pager } from "../../components/common/ui";
import { ItemGrid } from "../../components/cards/ItemCard";
import { useLocSearch, useMetSearch, useEuropeanaSearch, useCommonsSearch } from "../../services/queries";
import { EUROPEANA_KEY } from "../../services/api/europeana";
import { useExplorerStore } from "../../store/useExplorerStore";

type Source = "loc" | "met" | "europeana" | "commons";

const SOURCES: { id: Source; label: string; licence: string }[] = [
  { id: "loc", label: "All Library of Congress", licence: "Many items are public domain, but rights vary by item. Always check the rights statement on the source page." },
  { id: "met", label: "The Met", licence: "Only items marked Open Access are CC0. Other items are labelled and need permission to reuse." },
  { id: "europeana", label: "Europeana", licence: "Each item carries its own rights statement from the contributing institution." },
  { id: "commons", label: "Wikimedia Commons", licence: "Licences vary per file (public domain, CC BY, CC BY-SA and others). Credit is shown when the file provides it." },
];
const QUICK = [
  "Taj Mahal",
  "Roman",
  "Egypt",
  "Ahmedabad",
  "Samurai",
  "Mughal",
  "Greek",
  "Renaissance",
  "Victorian",
  "Maya",
  "Ottoman",
  "Silk Road",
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
  const info = SOURCES.find((s) => s.id === source)!;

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
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search the archive" aria-label="Search the archive" className="h-12 rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60 md:col-span-2 lg:col-span-1" />
          <input value={fromIn} onChange={(e) => setFromIn(e.target.value)} inputMode="numeric" placeholder="From year, e.g. 1850" aria-label="From year" className="h-12 rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <input value={toIn} onChange={(e) => setToIn(e.target.value)} inputMode="numeric" placeholder="To year, e.g. 1950" aria-label="To year" className="h-12 rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <button className="h-12 rounded-[10px] bg-gold px-8 text-xs font-semibold text-[#101012] hover:bg-gold-soft md:col-span-2 lg:col-span-1">Search</button>
        </form>
        <div className="mt-4 flex items-start gap-2.5 text-xs text-faint">
          <div className="shrink-0 pt-1">Try:</div>
          <div className="flex flex-wrap items-center gap-2">
            {QUICK.map((t) => <button key={t} onClick={() => { setInput(t); set({ archiveQ: t, archivePage: 1 }); }} className="rounded-[10px] border border-white/10 px-3 py-1 text-muted hover:border-gold hover:text-ink">{t}</button>)}
          </div>
        </div>
      </PageHeader>

      <div className="pt-8">
        <p className="mb-6 border-l-2 border-gold/50 pl-4 text-xs leading-5 text-muted"><div className="inline text-ink">Licence note.</div> {info.licence} {source !== "met" && source !== "commons" && range.from === undefined && "Year filters use positive (CE) years."}</p>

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
