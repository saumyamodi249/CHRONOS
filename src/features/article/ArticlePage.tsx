import { Link, useParams } from "react-router-dom";
import { LuExternalLink } from "react-icons/lu";
import { SafeImage, Spinner, ErrorState, SectionHeading } from "../../components/common/ui";
import SaveButton from "../../components/common/SaveButton";
import { ItemGrid } from "../../components/cards/ItemCard";
import { useWikiSummary, useWikiExtract, useMetSearch, useLocSearch } from "../../services/queries";
import { wikiSummaryToItem } from "../../services/adapters/articleAdapter";
import { cacheItems } from "../../lib/itemCache";

export default function ArticlePage() {
  const { title = "" } = useParams();
  const summary = useWikiSummary(title);
  const extract = useWikiExtract(title);
  const met = useMetSearch({ q: title, perPage: 4 });
  const loc = useLocSearch({ q: title, perPage: 4 });

  if (summary.isLoading) return <div className="px-9 pt-16"><Spinner label="Opening article" /></div>;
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
      <div className="relative h-[480px] overflow-hidden border-b border-white/[0.07] md:h-[600px]">
        <SafeImage src={hero} alt={s.title} className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/10" />
        <div className="absolute inset-x-0 bottom-0 flex max-w-[1100px] flex-col justify-end px-6 pb-10 md:px-10">
          <p className="label mb-3 text-gold">Article · Wikipedia</p>
          <h1 className="font-serif text-5xl font-medium leading-[1.02] text-ink md:text-7xl">{s.title}</h1>
          {s.description && <p className="mt-3 text-base text-[#c3bdb2]">{s.description}</p>}
        </div>
      </div>

      <div className="max-w-[1100px] pt-10">
        <div className="mb-10 flex flex-wrap items-center gap-4">
          <SaveButton item={item} variant="full" />
          <a href={s.content_urls.desktop.page} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white/20 px-5 py-3 text-xs hover:border-gold">Read on Wikipedia <LuExternalLink size={13} /></a>
          {s.coordinates && (
            <Link
              to={`/world?lat=${s.coordinates.lat}&lon=${s.coordinates.lon}&name=${encodeURIComponent(s.title)}`}
              className="px-2 py-3 text-xs text-gold-soft hover:underline"
            >
              Open the World map
            </Link>
          )}
        </div>

        <p className="font-serif text-2xl leading-relaxed text-ink md:text-[28px]">{s.extract}</p>

        <div className="mt-8 max-w-[680px] space-y-5 font-serif text-[19px] leading-[1.75] text-[#c9c2b4]">
          {extract.isLoading ? <Spinner label="Loading full text" /> : body.slice(1).map((p, i) => (
            /^[A-Z][^.!?]{0,60}$/.test(p) ? <h3 key={i} className="pt-4 font-serif text-3xl text-ink">{p}</h3> : <p key={i}>{p}</p>
          ))}
        </div>
        <p className="mt-8 border-l-2 border-gold/50 pl-4 text-xs leading-5 text-muted">
          Text from Wikipedia, licensed CC BY-SA 4.0. This page shows the first part of the article; the full text and its edit history are on Wikipedia.
          Lead image: see its file page on Wikimedia Commons for author and licence.
        </p>

        <div className="mt-20">
          <SectionHeading eyebrow="Related in the archive" title="Records that mention this topic" description="Matched by search text from The Met and the Library of Congress. They may relate loosely, so check each date and source." />
          {related.length ? <ItemGrid items={related} /> : met.isLoading || loc.isLoading ? <Spinner /> : <p className="text-sm text-muted">No related archive items found.</p>}
        </div>
      </div>
    </article>
  );
}
