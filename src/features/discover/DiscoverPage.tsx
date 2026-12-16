import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { LuInfo } from "react-icons/lu";
import { PageHeader, CardSkeletons, EmptyState, ErrorState, Chip } from "../../components/common/ui";
import SelectMenu from "../../components/common/SelectMenu";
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
    <section className="mt-10 md:mt-12 lg:mt-14">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 md:mb-5">
        <h2 className="font-serif text-xl text-[var(--theme-ink)] md:text-2xl lg:text-3xl">{title}</h2>
        <p className="text-[11px] text-[var(--theme-faint)] md:text-xs">{subtitle}{q.data?.total ? ` · ${q.data.total.toLocaleString()} matches` : ""}</p>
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
  const hasUrlParams = ["place", "period", "topic", "q"].some((k) => params.has(k));
  const placeP = hasUrlParams ? (params.get("place") ?? "") : stored.place;
  const periodP = hasUrlParams ? (params.get("period") ?? "") : stored.periodId;
  const topicP = hasUrlParams ? (params.get("topic") ?? "") : stored.topicId;
  const qP = hasUrlParams ? (params.get("q") ?? "") : stored.discoverQ;

  const [place, setPlace] = useState(placeP);
  const [free, setFree] = useState(qP);
  const tab = stored.discoverTab;

  useEffect(() => {
    setPlace(placeP);
    setFree(qP);
    if (!hasUrlParams && (stored.place || stored.discoverQ || stored.periodId || stored.topicId)) {
      const next = new URLSearchParams();
      if (stored.place) next.set("place", stored.place);
      if (stored.discoverQ) next.set("q", stored.discoverQ);
      if (stored.periodId) next.set("period", stored.periodId);
      if (stored.topicId) next.set("topic", stored.topicId);
      setParams(next, { replace: true });
    } else if (hasUrlParams && (stored.place !== placeP || stored.discoverQ !== qP || stored.periodId !== periodP || stored.topicId !== topicP)) {
      stored.set({ place: placeP, discoverQ: qP, periodId: periodP, topicId: topicP });
    }
  }, [hasUrlParams, placeP, qP, periodP, topicP, stored, setParams]);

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
    stored.set({
      place: next.get("place") ?? "",
      discoverQ: next.get("q") ?? "",
      periodId: next.get("period") ?? "",
      topicId: next.get("topic") ?? "",
    });
    setParams(next);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    update({ place: place.trim(), q: free.trim() });
  };

  const show = (t: Tab) => tab === "all" || tab === t;

  return (
    <>
      <PageHeader eyebrow="Discover" title="Choose a place. Choose a time." description="Explore history through four collections, uncovering the people, places, events, and cultural treasures that shaped our world.">
        <form onSubmit={submit} className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3 lg:grid-cols-5">
          <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Serach a place, e.g. Ahmedabad" aria-label="Place" className="h-10 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3 text-xs outline-none focus:border-[var(--theme-gold)]/60 md:h-11 md:text-sm lg:h-12 lg:px-4" />
          <input value={free} onChange={(e) => setFree(e.target.value)} placeholder="Keyword (optional)" aria-label="Keyword" className="h-10 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3 text-xs outline-none focus:border-[var(--theme-gold)]/60 md:h-11 md:text-sm lg:h-12 lg:px-4" />
          <SelectMenu
            value={periodP}
            onChange={(v) => update({ period: v })}
            ariaLabel="Period"
            className="h-10 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-3 text-xs focus:border-[var(--theme-gold)]/60 md:h-11 md:text-sm lg:h-12"
            options={[{ value: "", label: "Any time" }, ...PERIODS.map((p) => ({ value: p.id, label: p.label }))]}
          />
          <SelectMenu
            value={topicP}
            onChange={(v) => update({ topic: v })}
            ariaLabel="Topic"
            className="h-10 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-3 text-xs focus:border-[var(--theme-gold)]/60 md:h-11 md:text-sm lg:h-12"
            options={[{ value: "", label: "Any topic" }, ...TOPICS.map((t) => ({ value: t.id, label: t.label }))]}
          />
          <button className="h-10 rounded-[10px] bg-[var(--theme-gold)] px-6 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)] md:col-span-2 md:h-11 lg:col-span-1 lg:h-12 lg:px-8">Discover</button>
        </form>
      </PageHeader>

      <div className="pb-10">
        {!hasQuery ? (
          <div className="mt-8 md:mt-10 lg:mt-12"><EmptyState title="Pick a place to begin" hint="Try “Ahmedabad” with the 15th century and Architecture, or “Egypt” in the Ancient World." /></div>
        ) : (
          <>
            <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[var(--theme-gold)]/20 bg-[var(--theme-gold)]/[0.04] p-3 text-[11px] leading-5 text-[var(--theme-muted)] md:mt-8 md:gap-3 md:p-4 md:text-xs">
              <LuInfo size={16} className="mt-0.5 shrink-0 text-[var(--theme-gold)]" />
              <p>
                Showing results for <div className="inline text-[var(--theme-ink)]">“{base}”</div> · {period ? `${period.label} (${formatYear(period.from)} to ${formatYear(period.to)})` : "All Time"}.
                {" "}Explore historical records, museum collections, and related articles. Period filters apply to dated museum and archive objects, while articles are matched by topic relevance.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {([["all", "All sources"], ["articles", "Articles"], ["photos", "Photographs"], ["art", "Art and artifacts"], ["europe", "European collections"]] as [Tab, string][]).map(([t, label]) => (
                <Chip key={t} active={tab === t} onClick={() => stored.set({ discoverTab: t })}>{label}</Chip>
              ))}
            </div>

            {show("articles") && <Block title="Articles" subtitle="Wikipedia" q={wiki} />}
            {show("photos") && <Block title="Photographs, maps and documents" subtitle="Library of Congress" q={loc} />}
            {show("art") && <Block title="Art and artifacts" subtitle="The Metropolitan Museum of Art (Open Access)" q={met} />}
            {show("europe") && (EUROPEANA_KEY ? <Block title="European collections" subtitle="Europeana" q={eu} /> : (
              <section className="mt-10 md:mt-12 lg:mt-14">
                <h2 className="mb-4 font-serif text-xl md:text-2xl lg:text-3xl">European collections</h2>
                <EmptyState title="Europeana is switched off" hint="Add a free key as VITE_EUROPEANA_KEY in your .env file to enable it." />
              </section>
            ))}
          </>
        )}
      </div>
    </>
  );
}
