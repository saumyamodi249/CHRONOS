import { useMemo, useState, type FormEvent } from "react";
import { PageHeader, SafeImage, CardSkeletons, EmptyState, ErrorState } from "../../components/common/ui";
import { useCommonsSearch, useLocSearch } from "../../services/queries";
import { useExplorerStore } from "../../store/useExplorerStore";
import type { HistoricalItem } from "../../types";
import { truncate } from "../../utils/text";

const HISTORIC_YEAR = 1950;
const MODERN_YEAR = 2000;

function Compare({ then, now }: { then: HistoricalItem; now: HistoricalItem }) {
  const [pos, setPos] = useState(50);
  const cap = (i: HistoricalItem, label: string) => (
    <div className="max-w-[46%] bg-black/70 px-3 py-2 text-[11px] leading-4 text-white backdrop-blur">
      <div className="label inline text-[9px] text-gold-soft">{label}</div><br />
      {truncate(i.title, 60)} · {i.date ?? "undated"}
    </div>
  );
  return (
    <div>
      <div className="relative h-[280px] select-none overflow-hidden rounded-xl border border-white/[0.08] bg-black md:h-[460px] lg:h-[560px]">
        <SafeImage src={now.fullImageUrl ?? now.imageUrl} alt={`Modern view: ${now.title}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <SafeImage src={then.fullImageUrl ?? then.imageUrl} alt={`Historical view: ${then.title}`} className="h-full w-full object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }}>
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-bg/90 text-xs text-gold">⇆</div>
        </div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Reveal historical or modern image" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        <div className="pointer-events-none absolute bottom-4 left-4">{cap(then, "Then")}</div>
        <div className="pointer-events-none absolute bottom-4 right-4 text-right">{cap(now, "Now")}</div>
      </div>
      <div className="mt-4 grid gap-4 text-xs leading-5 text-muted md:grid-cols-2">
        {[then, now].map((i, n) => (
          <p key={n}><div className="inline text-ink">{n === 0 ? "Then" : "Now"}:</div> {i.title}. {i.source}{i.creator ? `, ${truncate(i.creator, 50)}` : ""}. Licence: {truncate(i.license, 80)} <a href={i.sourceUrl} target="_blank" rel="noreferrer" className="text-gold-soft underline">Source</a></p>
        ))}
      </div>
      <p className="mt-4 border-l-2 border-gold/50 pl-4 text-xs leading-5 text-muted">
        You chose this pair. CHRONOS cannot verify that both photos show the same spot from the same angle, so treat the comparison as a visual aid, not a confirmed match.
      </p>
    </div>
  );
}

function Picker({ title, hint, items, loading, error, selected, onPick }: {
  title: string; hint: string; items: HistoricalItem[]; loading: boolean; error: unknown; selected?: HistoricalItem; onPick: (i: HistoricalItem) => void;
}) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-ink md:text-3xl">{title}</h3>
      <p className="mb-4 text-xs text-faint">{hint}</p>
      {loading ? <CardSkeletons count={4} /> : error ? <ErrorState error={error} /> : items.length === 0 ? (
        <EmptyState title="No dated photos found" hint="Try a more specific place name, such as a monument, street or city." />
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {items.slice(0, 12).map((i) => (
            <button key={i.id} onClick={() => onPick(i)} aria-pressed={selected?.id === i.id} className={`group overflow-hidden rounded-[10px] border text-left transition ${selected?.id === i.id ? "border-gold" : "border-white/[0.08] hover:border-gold/50"}`}>
              <SafeImage src={i.imageUrl} alt={i.title} className="h-28 w-full object-cover" />
              <p className="px-2 py-1.5 text-[11px] text-muted">{i.date ? `${i.date}` : "Undated"} · {i.sourceId === "loc" ? "LoC" : "Commons"}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ThenNowPage() {
  const { thenNowPlace: place, thenNowThen: then, thenNowNow: now, set } = useExplorerStore();
  const [input, setInput] = useState(place);

  const loc = useLocSearch({ q: place, format: "photos", from: 1840, to: HISTORIC_YEAR, perPage: 20 });
  const cThen = useCommonsSearch(`"${place}" (historic OR vintage OR 1890s OR 1900s OR 1910s OR 1920s OR 1930s OR 1940s) filetype:bitmap`, true, 40);
  const cNow = useCommonsSearch(`"${place}" filetype:bitmap`, true, 50);

  const thenItems = useMemo(() => {
    const fromLoc = loc.data?.items ?? [];
    const fromCommons = (cThen.data?.items ?? []).filter((i) => i.year !== undefined && i.year < HISTORIC_YEAR);
    return [...fromLoc, ...fromCommons];
  }, [loc.data, cThen.data]);
  const nowItems = useMemo(() => (cNow.data?.items ?? []).filter((i) => i.year !== undefined && i.year >= MODERN_YEAR), [cNow.data]);

  const submit = (e: FormEvent) => { e.preventDefault(); set({ thenNowPlace: input.trim(), thenNowThen: undefined, thenNowNow: undefined }); };

  return (
    <>
      <PageHeader eyebrow="Then & Now" title="See how a place has changed." description="Pick a place, choose one historical photograph and one modern photograph, then slide between them. Only photographs with a known date are offered.">
        <form onSubmit={submit} className="flex flex-col gap-3 md:max-w-2xl md:flex-row">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="A city or landmark, e.g. Jama Masjid Ahmedabad" aria-label="Place" className="h-12 flex-1 rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <button className="h-12 rounded-[10px] bg-gold px-8 text-xs font-semibold text-[#101012] hover:bg-gold-soft">Find photos</button>
        </form>
      </PageHeader>

      <div className="pt-10">
        {then && now ? <Compare then={then} now={now} /> : (
          <div className="rounded-lg border border-dashed border-white/10 px-6 py-10 text-center text-sm text-muted">Choose one photo from each side to start comparing.</div>
        )}

        <div className="mt-10 grid gap-8 md:mt-12 md:gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-12">
          <Picker title="Then" hint={`Before ${HISTORIC_YEAR}. Library of Congress and Wikimedia Commons.`} items={thenItems} loading={loc.isLoading && cThen.isLoading} error={loc.error && cThen.error ? loc.error : undefined} selected={then} onPick={(item) => set({ thenNowThen: item })} />
          <Picker title="Now" hint={`${MODERN_YEAR} onwards. Wikimedia Commons.`} items={nowItems} loading={cNow.isLoading} error={cNow.error} selected={now} onPick={(item) => set({ thenNowNow: item })} />
        </div>
      </div>
    </>
  );
}
