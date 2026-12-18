import { Link, useParams } from "react-router-dom";
import { LuExternalLink } from "react-icons/lu";
import SafeImage from "../../components/common/SafeImage";
import Spinner from "../../components/common/Spinner";
import ErrorState from "../../components/common/ErrorState";
import SectionHeading from "../../components/common/SectionHeading";
import SaveButton from "../../components/common/SaveButton";
import { ItemGrid } from "../../components/cards/ItemCard";
import { useWikiSummary, useWikiExtract, useMetSearch, useLocSearch } from "../../services/queries";
import { wikiSummaryToItem } from "../../services/adapters/articleAdapter";
import { cacheItems } from "../../lib/itemCache";
import { getStory } from "../../data/stories";

export default function ArticlePage() {
  const { title: rawTitle = "", slug } = useParams();
  const storyMatch = slug
    ? getStory(slug)?.chapters.find((c) => c.wiki.replace(/ /g, "-") === rawTitle)?.wiki
    : undefined;
  const title = storyMatch ?? (slug ? rawTitle.replace(/-/g, " ") : rawTitle);
  const summary = useWikiSummary(title);
  const extract = useWikiExtract(title);
  const met = useMetSearch({ q: title, perPage: 4 });
  const loc = useLocSearch({ q: title, perPage: 4 });

  if (summary.isLoading) return <div className="flex min-h-[60vh] items-center justify-center"><Spinner /></div>;
  if (summary.error || !summary.data) {
    return <div className="mx-auto max-w-2xl px-5 pt-20"><ErrorState title="Article not found" error={summary.error} onRetry={() => summary.refetch()} /></div>;
  }
  const s = summary.data;
  const item = cacheItems([wikiSummaryToItem(s)])[0];
  const body = (extract.data ?? "").split("\n").filter((p) => p.trim()).slice(0, 14);
  const hero = s.originalimage?.source ?? s.thumbnail?.source;
  const related = [...(met.data?.items ?? []), ...(loc.data?.items ?? [])];

  return (
    <article>
      <div className="relative h-[320px] overflow-hidden border-b border-[var(--theme-border-subtle)] md:h-[480px] lg:h-[580px]">
        <SafeImage src={hero} alt={s.title} className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/55 to-[var(--theme-bg)]/10" />
        <div className="absolute inset-x-0 bottom-0 flex max-w-[1100px] flex-col justify-end px-4 pb-6 md:px-10 md:pb-10">
          <p className="label mb-2 text-[var(--theme-gold)] md:mb-3">Article · Wikipedia</p>
          <h1 className="font-serif text-4xl font-medium leading-[1.02] text-[var(--theme-ink)] md:text-6xl lg:text-7xl">{s.title}</h1>
          {s.description && <p className="mt-2 text-sm text-[var(--theme-ink-soft)] md:mt-3 md:text-base">{s.description}</p>}
        </div>
      </div>

      <div className="pt-10">
        <div className="mb-10 flex flex-wrap items-center gap-4">
          <SaveButton item={item} variant="full" />
          <a href={s.content_urls.desktop.page} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-[10px] border border-[var(--theme-border-strong)] px-5 py-3 text-xs font-medium hover:border-[var(--theme-gold)]">Read on Wikipedia <LuExternalLink size={13} /></a>
          {s.coordinates && (
            <Link
              to={`/world-through-time?lat=${s.coordinates.lat}&lon=${s.coordinates.lon}&name=${encodeURIComponent(s.title)}`}
              className="px-2 py-3 text-xs font-medium text-[var(--theme-gold-soft)] hover:underline"
            >
              Open the World map
            </Link>
          )}
        </div>

        <p className="font-serif text-xl leading-relaxed text-[var(--theme-ink)] md:text-2xl lg:text-[28px]">{s.extract}</p>

        <div className="mt-6 space-y-5 font-serif text-[17px] leading-[1.75] text-[var(--theme-ink-soft)] md:mt-8 md:space-y-6 md:text-[19px] md:leading-[1.8]">
          {extract.isLoading ? <Spinner label="Loading full text" /> : body.slice(1).map((p, i) => (
            /^[A-Z][^.!?]{0,60}$/.test(p) ? <h3 key={i} className="pt-4 font-serif text-2xl font-medium text-[var(--theme-ink)] md:text-3xl">{p}</h3> : <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="Related in the archive" title="Records that mention this topic" description="Historical artworks, photographs, and records connected to this topic across museum and archive collections." />
          {related.length ? <ItemGrid items={related} /> : met.isLoading || loc.isLoading ? <Spinner /> : <p className="text-sm text-[var(--theme-muted)]">No related archive items found.</p>}
        </div>
      </div>
    </article>
  );
}
