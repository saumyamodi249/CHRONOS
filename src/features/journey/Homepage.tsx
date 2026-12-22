import { AnimatePresence, motion } from "framer-motion";
import DiscoverBar from "./DiscoverBar";
import SafeImage from "../../components/common/SafeImage";
import { HERO_SITES } from "../../data/journey";
import { useHeroSlider } from "../../hooks/journey";

export default function Homepage() {
  const { i, setI, site, data, img } = useHeroSlider();

  return (
    <section>
      <div className="relative flex min-h-[480px] flex-col justify-end rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] md:min-h-[560px] lg:min-h-[620px]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          <AnimatePresence>
            <motion.div key={site} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
              <SafeImage src={img} fallbackSrc={data?.thumbnail?.source} alt={data?.title ?? "Historic site"} className={`h-full w-full object-cover ${site === "Christ the Redeemer (statue)" ? "object-[center_12%]" : "object-[center_20%]"}`} />
            </motion.div>
          </AnimatePresence>
          <div className="hero-shade absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)]/90 via-[var(--theme-bg)]/45 to-transparent md:from-[var(--theme-bg)]/80 md:via-transparent" />
        </div>

        <div className="absolute left-5 right-5 top-4 z-10 text-right text-[11px] text-[var(--theme-overlay-text)] drop-shadow md:left-auto md:right-10 md:top-8 md:text-sm lg:right-14 lg:top-10 lg:text-base">
          Now showing: <span className="font-medium text-[var(--theme-ink)]">{data?.title ?? "…"}</span>{" "}
          {data && (
            <a href={data.content_urls.desktop.page} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="underline decoration-[var(--theme-overlay-underline)] hover:text-[var(--theme-gold-soft)]">
              (Wikipedia)
            </a>
          )}
        </div>

        <div className="relative p-5 pt-14 md:p-10 md:pt-16 lg:p-14">
          <h1 className="font-serif text-[40px] font-medium leading-[1.02] tracking-tight text-[var(--theme-ink)] md:text-[66px] lg:text-[92px]">
            Choose a place.<br />Choose a time.<br />
            <span className="italic text-[var(--theme-gold-soft)]">Discover its past.</span>
          </h1>
          <p className="mt-3 max-w-[600px] text-xs leading-6 text-[var(--theme-ink-soft)] md:mt-3.5 md:text-sm lg:mt-5 lg:text-base lg:leading-7">
            Articles, archival photographs and museum objects from four collections, gathered around one place and one period.
          </p>
          <div className="mt-7 md:mt-12"><DiscoverBar /></div>
          <div className="mt-5 flex justify-center md:mt-6 md:justify-end">
            <div className="flex gap-1.5 md:gap-2">
              {HERO_SITES.map((h, n) => (
                <button key={h} onClick={() => setI(n)} aria-label={`Show ${h}`} className={`h-[1px] w-3.5 transition md:w-5 lg:w-6 ${n === i ? "bg-[var(--theme-gold)]" : "bg-[var(--theme-dot-muted)] hover:bg-[var(--theme-dot-hover)]"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
