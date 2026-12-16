import { Link, useParams } from "react-router-dom";
import { LuArrowLeft, LuExternalLink } from "react-icons/lu";
import { getStory, type StoryChapter } from "../../data/stories";
import { useWikiSummary } from "../../services/queries";
import { SafeImage, Spinner } from "../../components/common/ui";
import SaveButton from "../../components/common/SaveButton";
import { wikiSummaryToItem } from "../../services/adapters/articleAdapter";

function Chapter({ ch, index, storySlug }: { ch: StoryChapter; index: number; storySlug: string }) {
  const { data, isLoading, error } = useWikiSummary(ch.wiki);
  const flip = index % 2 === 1;
  return (
    <section className={`flex flex-col gap-6 border-t border-[var(--theme-border-subtle)] py-8 md:gap-8 md:py-10 xl:items-stretch xl:gap-14 xl:py-14 ${flip ? "xl:flex-row-reverse" : "xl:flex-row"}`}>
      <div className="relative mx-auto w-full max-w-[440px] shrink-0 xl:mx-0 xl:min-h-[260px] xl:w-[42%] xl:max-w-[520px]">
        <SafeImage src={data?.originalimage?.source ?? data?.thumbnail?.source} alt={ch.heading} className="aspect-[4/3] w-full rounded-lg object-cover xl:aspect-auto xl:absolute xl:inset-0 xl:h-full" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="label text-[var(--theme-gold)]">Chapter {index + 1}</p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium text-[var(--theme-ink)] md:mt-2 md:text-3xl lg:text-4xl">{ch.heading}</h2>
        {isLoading ? <Spinner /> : error || !data ? <p className="mt-4 text-sm text-[var(--theme-muted)]">This chapter could not be loaded.</p> : (
          <>
            <p className="mt-3 font-serif text-base leading-relaxed text-[var(--theme-ink-soft)] md:mt-4 md:text-lg lg:mt-5 lg:text-xl">{data.extract}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium md:mt-6 md:gap-4">
              <Link to={`/stories/${storySlug}/${encodeURIComponent(ch.wiki.replace(/ /g, "-"))}`} className="rounded-[10px] border border-[var(--theme-gold)]/50 px-4 py-2.5 text-[var(--theme-gold-soft)] hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">Read the article</Link>
              <a href={data.content_urls.desktop.page} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[var(--theme-muted)] hover:text-[var(--theme-gold-soft)]">Wikipedia <LuExternalLink size={12} /></a>
              <SaveButton item={wikiSummaryToItem(data)} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default function StoryPage() {
  const { slug } = useParams();
  const story = getStory(slug);
  const cover = useWikiSummary(story?.cover);
  if (!story) return <div className="px-9 pt-20 text-center"><p className="font-serif text-3xl font-medium">Story not found</p><Link to="/stories" className="mt-4 inline-block text-xs font-medium text-[var(--theme-gold-soft)] underline">Back to stories</Link></div>;

  return (
    <div>
      <div className="relative h-[340px] overflow-hidden border-b border-[var(--theme-border-subtle)] md:h-[440px] lg:h-[520px]">
        <SafeImage src={cover.data?.originalimage?.source ?? cover.data?.thumbnail?.source} alt={story.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/60 to-[var(--theme-bg)]/20" />
        <div className="relative flex h-full max-w-[1100px] flex-col justify-end px-4 pb-8 md:px-10 md:pb-12">
          <Link to="/stories" className="mb-4 flex items-center gap-2 text-xs font-medium text-[var(--theme-muted)] hover:text-[var(--theme-gold-soft)] md:mb-6"><LuArrowLeft size={14} /> All stories</Link>
          <p className="label mb-2 text-[var(--theme-gold)] md:mb-3">{story.category}</p>
          <h1 className="font-serif text-4xl font-medium leading-[1.02] text-[var(--theme-ink)] md:text-6xl lg:text-7xl">{story.title}</h1>
          <p className="mt-3 max-w-xl text-sm text-[var(--theme-ink-soft)] md:mt-4 md:text-base">{story.deck}</p>
        </div>
      </div>
      <div>
        {story.chapters.map((c, i) => <Chapter key={c.wiki} ch={c} index={i} storySlug={story.slug} />)}
      </div>
    </div>
  );
}
