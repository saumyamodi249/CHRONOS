import { useState, type FormEvent } from "react";
import { PageHeader, Chip, CardSkeletons, EmptyState, ErrorState, Pager } from "../../components/common/ui";
import { ItemGrid } from "../../components/cards/ItemCard";
import { useLocSearch, useMetSearch, useEuropeanaSearch, useCommonsSearch } from "../../services/queries";
import { EUROPEANA_KEY } from "../../services/api/europeana";
import type { LocFormat } from "../../services/api/loc";

type Source = "loc" | "met" | "europeana" | "commons";

const SOURCES: { id: Source; label: string; licence: string }[] = [
  { id: "loc", label: "Library of Congress", licence: "Many items are public domain, but rights vary by item. Always check the rights statement on the source page." },
  { id: "met", label: "The Met", licence: "Only items marked Open Access are CC0. Other items are labelled and need permission to reuse." },
  { id: "europeana", label: "Europeana", licence: "Each item carries its own rights statement from the contributing institution." },
  { id: "commons", label: "Wikimedia Commons", licence: "Licences vary per file (public domain, CC BY, CC BY-SA and others). Credit is shown when the file provides it." },
];
const QUICK = ["Taj Mahal", "Roman", "Egypt", "Ahmedabad", "Samurai", "Mughal"];
const PER_PAGE = 24;

export default function ArchivePage() {
  const [source, setSource] = useState<Source>("loc");
  const [format, setFormat] = useState<LocFormat>("photos");
  const [input, setInput] = useState("Taj Mahal");
  const [q, setQ] = useState("Taj Mahal");
  const [fromIn, setFromIn] = useState("");
  const [toIn, setToIn] = useState("");
  const [range, setRange] = useState<{ from?: number; to?: number }>({});
  const [page, setPage] = useState(1);

  const common = { q, page, from: range.from, to: range.to, perPage: PER_PAGE };
  const loc = useLocSearch({ ...common, format, enabled: source === "loc" });
  const met = useMetSearch({ ...common, perPage: 20, enabled: source === "met" });
  const eu = useEuropeanaSearch({ ...common, enabled: source === "europeana" });
  const commons = useCommonsSearch(q, source === "commons", 30);

  const active = { loc, met, europeana: eu, commons }[source];
  const info = SOURCES.find((s) => s.id === source)!;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setQ(input.trim());
    const f = fromIn ? Number(fromIn) : undefined;
    const t = toIn ? Number(toIn) : undefined;
    setRange(f !== undefined && t !== undefined && !Number.isNaN(f) && !Number.isNaN(t) ? { from: f, to: t } : {});
    setPage(1);
  };
  const pick = (s: Source) => { setSource(s); setPage(1); };

  return (
    <>
      <PageHeader eyebrow="Archive" title="A visual library of the past." description="Photographs, maps, manuscripts, paintings and objects from public collections, each with its source and licence.">
        <div className="flex flex-wrap gap-2">
          {SOURCES.map((s) => <Chip key={s.id} active={source === s.id} onClick={() => pick(s.id)}>{s.label}</Chip>)}
        </div>
        <form onSubmit={submit} className="mt-5 grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search the archive" aria-label="Search the archive" className="h-12 border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          {source === "loc" ? (
            <select value={format} onChange={(e) => { setFormat(e.target.value as LocFormat); setPage(1); }} aria-label="Format" className="h-12 border border-white/12 bg-[#0f1013] px-3 text-sm outline-none focus:border-gold/60">
              <option value="photos">Photographs</option><option value="maps">Maps</option><option value="manuscripts">Manuscripts</option>
            </select>
          ) : <div className="hidden md:block" />}
          <input value={fromIn} onChange={(e) => setFromIn(e.target.value)} inputMode="numeric" placeholder="From year" aria-label="From year" className="h-12 border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <input value={toIn} onChange={(e) => setToIn(e.target.value)} inputMode="numeric" placeholder="To year" aria-label="To year" className="h-12 border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <button className="h-12 bg-gold px-8 text-xs font-semibold text-[#101012] hover:bg-gold-soft">Search</button>
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-faint">
          Try:
          {QUICK.map((t) => <button key={t} onClick={() => { setInput(t); setQ(t); setPage(1); }} className="rounded-full border border-white/10 px-3 py-1 text-muted hover:border-gold hover:text-ink">{t}</button>)}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1400px] px-5 pt-8 md:px-9">
        <p className="mb-6 border-l-2 border-gold/50 pl-4 text-xs leading-5 text-muted"><span className="text-ink">Licence note.</span> {info.licence} {source !== "met" && source !== "commons" && range.from === undefined && "Year filters use positive (CE) years."}</p>

        {source === "europeana" && !EUROPEANA_KEY ? (
          <EmptyState title="Europeana is switched off" hint="Add a free key as VITE_EUROPEANA_KEY in your .env file and restart the dev server." />
        ) : active.isLoading ? <CardSkeletons count={8} /> : active.error ? (
          <ErrorState error={active.error} onRetry={() => active.refetch()} />
        ) : (active.data?.items.length ?? 0) === 0 ? (
          <EmptyState title="No records with images found" hint="Try a simpler word, remove the year range, or switch source." />
        ) : (
          <>
            <ItemGrid items={active.data!.items} />
            {source !== "commons" && <Pager page={page} onPage={setPage} hasMore={active.data!.hasMore} total={active.data!.total} />}
          </>
        )}
      </div>
    </>
  );
}
