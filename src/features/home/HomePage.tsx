import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowRight, LuChevronRight } from "react-icons/lu";
import DiscoverBar from "../../components/common/DiscoverBar";
import { SafeImage, SectionHeading, CardSkeletons, ErrorState } from "../../components/common/ui";
import ItemCard from "../../components/cards/ItemCard";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { useOnThisDay, useWikiSummary } from "../../services/queries";
import { ERA_PERIODS } from "../../data/periods";
import { STORIES } from "../../data/stories";
import { formatYear } from "../../utils/year";

const HERO = [
  "Great Wall of China",
  "Petra",
  "Colosseum",
  "Chichen Itza",
  "Machu Picchu",
  "Taj Mahal",
  "Christ the Redeemer (statue)",
];
const ERA_IMAGES: Record<string, string> = {
  ancient: "Great Pyramid of Giza", medieval: "Alhambra", renaissance: "Florence Cathedral", modern: "Eiffel Tower",
};
const ERA_BLURBS: Record<string, string> = {
  ancient: "The birth of cities, writing and empires.", medieval: "Kingdoms, trade routes and cathedrals.",
  renaissance: "A rebirth of art and learning.", modern: "A world remade by revolution and industry.",
};
const CIVILIZATIONS = ["Ancient Egypt", "Roman Empire", "Mughal Empire", "Maya civilization", "Han dynasty", "Ottoman Empire"];

function Hero() {
  const [i, setI] = useState(0);
  const { data } = useWikiSummary(HERO[i]);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % HERO.length), 4500);
    return () => clearInterval(t);
  }, []);
  const img = data?.originalimage?.source ?? data?.thumbnail?.source;

  return (
    <section>
      <div className="relative flex min-h-[480px] flex-col justify-end overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] md:min-h-[560px] lg:min-h-[620px]">
        <AnimatePresence>
          <motion.div key={HERO[i]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
            <SafeImage src={img} fallbackSrc={data?.thumbnail?.source} alt={data?.title ?? "Historic site"} className={`h-full w-full object-cover ${HERO[i] === "Christ the Redeemer (statue)" ? "object-[center_12%]" : "object-[center_20%]"}`} />
          </motion.div>
        </AnimatePresence>
        <div className="hero-shade absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)]/90 via-[var(--theme-bg)]/45 to-transparent md:from-[var(--theme-bg)]/80 md:via-transparent" />

        <div className="absolute left-5 right-5 top-4 z-10 text-right text-[11px] text-[var(--theme-overlay-text)] drop-shadow md:left-auto md:right-10 md:top-8 md:text-sm lg:right-14 lg:top-10 lg:text-base">
          Now showing: <div className="inline font-medium text-[var(--theme-ink)]">{data?.title ?? "…"}</div>{" "}
          {data && (
            <a href={data.content_urls.desktop.page} target="_blank" rel="noreferrer" className="underline decoration-[var(--theme-overlay-underline)] hover:text-[var(--theme-gold-soft)]">
              (Wikipedia)
            </a>
          )}
        </div>

        <div className="relative p-5 pt-14 md:p-10 md:pt-16 lg:p-14">
          <h1 className="font-serif text-[40px] font-medium leading-[1.02] tracking-tight text-[var(--theme-ink)] md:text-[66px] lg:text-[92px]">
            Choose a place.<br />Choose a time.<br />
            <div className="inline italic text-[var(--theme-gold-soft)]">Discover its past.</div>
          </h1>
          <p className="mt-3 max-w-md text-xs leading-6 text-[var(--theme-ink-soft)] md:mt-3.5 md:text-sm lg:mt-5 lg:text-base lg:leading-7">
            Articles, archival photographs and museum objects from four collections, gathered around one place and one period.
          </p>
          <div className="mt-7 md:mt-12"><DiscoverBar /></div>
          <div className="mt-5 flex justify-center md:mt-6 md:justify-end">
            <div className="flex gap-1.5 md:gap-2">
              {HERO.map((h, n) => (
                <button key={h} onClick={() => setI(n)} aria-label={`Show ${h}`} className={`h-[1px] w-3.5 transition md:w-5 lg:w-6 ${n === i ? "bg-[var(--theme-gold)]" : "bg-[var(--theme-dot-muted)] hover:bg-[var(--theme-hover-fill)]0"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Today() {
  const { data, isLoading, error, refetch } = useOnThisDay();
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow={`Today in history · ${today}`} title="What happened on this day" description="Dated events from Wikipedia's “On this day” feed." />
      {isLoading ? <CardSkeletons count={4} /> : error ? <ErrorState error={error} onRetry={() => refetch()} /> : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4 md:gap-5 lg:grid-cols-4">
          {(data ?? []).slice(0, 8).map((item) => (
            <div key={item.id + item.year} className="flex flex-col">
              <p className="mb-2 font-serif text-2xl font-medium text-[var(--theme-gold)]/80 md:mb-3 md:text-3xl lg:text-4xl">{item.year !== undefined ? formatYear(item.year) : ""}</p>
              <ItemCard item={item} aspect="aspect-[16/10]" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function Eras() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow="Explore through time" title="Choose your era." description="Each era opens the timeline at that period." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {ERA_PERIODS.map((era) => (
          <WikiImageCard key={era.id} title={ERA_IMAGES[era.id]} label={era.label} blurb={`${ERA_BLURBS[era.id]} ${formatYear(era.from)} to ${era.to >= 2000 ? "present" : formatYear(era.to)}.`} to={`/timeline?from=${era.from}&to=${era.to}`} />
        ))}
      </div>
    </section>
  );
}

function Civilizations() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow="Featured civilizations" title="Worlds worth knowing" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CIVILIZATIONS.map((c) => (
          <WikiImageCard key={c} title={c} to={`/article/${encodeURIComponent(c)}`} height="h-[280px]" />
        ))}
      </div>
    </section>
  );
}

function StoriesTeaser() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow="Stories" title="History, retold." action={<Link to="/stories" className="flex items-center gap-1 text-sm font-medium text-[var(--theme-gold-soft)] hover:underline">All stories <LuChevronRight size={15} /></Link>} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {STORIES.slice(0, 3).map((s) => (
          <WikiImageCard key={s.slug} title={s.cover} label={s.title} blurb={s.deck} to={`/stories/${s.slug}`} height="h-[360px]" />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Today />
      <Eras />
      <Civilizations />
      <StoriesTeaser />
      <section className="pt-10 md:pt-14 lg:pt-16">
        <div className="gold-line mb-12 lg:mb-14" />
        <div className="flex flex-col items-center text-center">
          <h2 className="font-serif text-4xl font-medium text-[var(--theme-ink)] md:text-6xl lg:text-7xl">The past is always present.</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[var(--theme-muted)]">Start with a place you know and see how far back it goes.</p>
          <Link to="/discover" className="mt-8 flex items-center gap-3 rounded-[10px] border border-[var(--theme-gold)]/50 px-7 py-4 text-xs font-medium text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">
            Open Discover <LuArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
