import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { LuInfo } from "react-icons/lu";
import { PageHeader, CardSkeletons, EmptyState, ErrorState, Chip } from "../../components/common/ui";
import { ItemGrid } from "../../components/cards/ItemCard";
import { PERIODS, getPeriod } from "../../data/periods";
import { TOPICS, getTopic } from "../../data/topics";
import { useWikiSearch, useLocSearch, useMetSearch, useEuropeanaSearch } from "../../services/queries";
import { EUROPEANA_KEY } from "../../services/api/europeana";
import { useExplorerStore } from "../../store/useExplorerStore";
import type { SourceResult } from "../../types";
import type { UseQueryResult } from "@tanstack/react-query";
import { formatYear } from "../../utils/year";

type Tab = "all" | "articles" | "photos" | "art" | "europe";

function Block({ title, subtitle, q, limit }: { title: string; subtitle: string; q: UseQueryResult<SourceResult>; limit?: number }) {
  const items = (q.data?.items ?? []).slice(0, limit ?? 100);
  return (
    <section className="mt-14">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl text-ink md:text-2xl lg:text-3xl">{title}</h2>
        <p className="text-xs text-faint">{subtitle}{q.data?.total ? ` · ${q.data.total.toLocaleString()} matches` : ""}</p>
      </div>
      {q.isLoading ? <CardSkeletons count={4} /> : q.error ? (
        <ErrorState error={q.error} onRetry={() => q.refetch()} />
      ) : items.length === 0 ? (
        <EmptyState title="Nothing found here" hint="Try a broader place name, another period, or remove the topic." />
      ) : <ItemGrid items={items} />}
    </section>
  );
}

export default function DiscoverPage() {
  const [params, setParams] = useSearchParams();
  const stored = useExplorerStore();
  const placeP = params.get("place") ?? "";
  const periodP = params.get("period") ?? "";
  const topicP = params.get("topic") ?? "";
  const qP = params.get("q") ?? "";

  const [place, setPlace] = useState(placeP);
  const [free, setFree] = useState(qP);
  const [tab, setTab] = useState<Tab>("all");
  useEffect(() => { setPlace(placeP); setFree(qP); }, [placeP, qP]);

  const period = getPeriod(periodP);
  const topic = getTopic(topicP);
  const base = [qP, placeP, topic?.keywords].filter(Boolean).join(" ").trim();
  const wikiQ = [base, period?.label].filter(Boolean).join(" ");
  const hasQuery = base.length > 1;

  const wiki = useWikiSearch(hasQuery ? wikiQ : "", 12);
  const loc = useLocSearch({ q: hasQuery ? base : "", from: period?.from, to: period?.to, perPage: 12 });
  const met = useMetSearch({ q: hasQuery ? base : "", from: period?.from, to: period?.to, perPage: 12 });
  const eu = useEuropeanaSearch({ q: hasQuery ? base : "", from: period?.from, to: period?.to, perPage: 12 });

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    stored.set({ place: place.trim() });
    update({ place: place.trim(), q: free.trim() });
  };

  const show = (t: Tab) => tab === "all" || tab === t;

  return (
    <>
      <PageHeader eyebrow="Discover" title="Choose a place. Choose a time." description="One search, four collections. Results are grouped by source so you can see what each one contributes.">
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto]">
          <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Place, e.g. Ahmedabad" aria-label="Place" className="h-12 rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <input value={free} onChange={(e) => setFree(e.target.value)} placeholder="Keyword (optional)" aria-label="Keyword" className="h-12 rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-sm outline-none focus:border-gold/60" />
          <select value={periodP} onChange={(e) => update({ period: e.target.value })} aria-label="Period" className="h-12 rounded-[10px] border border-white/12 bg-[#0f1013] px-3 text-sm outline-none focus:border-gold/60">
            <option value="">Any time</option>
            {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
          <select value={topicP} onChange={(e) => update({ topic: e.target.value })} aria-label="Topic" className="h-12 rounded-[10px] border border-white/12 bg-[#0f1013] px-3 text-sm outline-none focus:border-gold/60">
            <option value="">Any topic</option>
            {TOPICS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <button className="h-12 rounded-[10px] bg-gold px-8 text-sm font-semibold text-[#101012] hover:bg-gold-soft md:col-span-2 lg:col-span-1 lg:text-base">Discover</button>
        </form>
      </PageHeader>

      <div className="pb-10">
        {!hasQuery ? (
          <div className="mt-12"><EmptyState title="Pick a place to begin" hint="Try “Ahmedabad” with the 15th century and Architecture, or “Egypt” in the Ancient World." /></div>
        ) : (
          <>
            <div className="mt-8 flex items-start gap-3 rounded-lg border border-gold/20 bg-gold/[0.04] p-4 text-xs leading-5 text-muted">
              <LuInfo size={16} className="mt-0.5 shrink-0 text-gold" />
              <p>
                Showing results for <span className="text-ink">“{base}”</span> · {period ? `${period.label} (${formatYear(period.from)} to ${formatYear(period.to)})` : "All Time"}.
                {" "}Explore historical records, museum collections, and related articles. Period filters apply to dated museum and archive objects, while articles are matched by topic relevance.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {([["all", "All sources"], ["articles", "Articles"], ["photos", "Photographs"], ["art", "Art and artifacts"], ["europe", "European collections"]] as [Tab, string][]).map(([t, label]) => (
                <Chip key={t} active={tab === t} onClick={() => setTab(t)}>{label}</Chip>
              ))}
            </div>

            {show("articles") && <Block title="Articles" subtitle="Wikipedia" q={wiki} />}
            {show("photos") && <Block title="Photographs, maps and documents" subtitle="Library of Congress" q={loc} />}
            {show("art") && <Block title="Art and artifacts" subtitle="The Metropolitan Museum of Art (Open Access)" q={met} />}
            {show("europe") && (EUROPEANA_KEY ? <Block title="European collections" subtitle="Europeana" q={eu} /> : (
              <section className="mt-14">
                <h2 className="mb-4 font-serif text-3xl">European collections</h2>
                <EmptyState title="Europeana is switched off" hint="Add a free key as VITE_EUROPEANA_KEY in your .env file to enable it." />
              </section>
            ))}
          </>
        )}
      </div>
    </>
  );
}
