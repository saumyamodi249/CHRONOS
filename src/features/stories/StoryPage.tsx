import { Link, useParams } from "react-router-dom";
import { LuArrowLeft, LuExternalLink } from "react-icons/lu";
import { getStory, type StoryChapter } from "../../data/stories";
import { useWikiSummary } from "../../services/queries";
import { SafeImage, Spinner } from "../../components/common/ui";
import SaveButton from "../../components/common/SaveButton";
import { wikiSummaryToItem } from "../../services/adapters/articleAdapter";

function Chapter({ ch, index }: { ch: StoryChapter; index: number }) {
  const { data, isLoading, error } = useWikiSummary(ch.wiki);
  const flip = index % 2 === 1;
  return (
    <section className="grid items-center gap-8 border-t border-white/[0.07] py-14 md:grid-cols-2 md:gap-14">
      <div className={flip ? "md:order-2" : ""}>
        <SafeImage src={data?.originalimage?.source ?? data?.thumbnail?.source} alt={ch.heading} className="aspect-[4/3] w-full rounded-lg object-cover" />
        {data && <p className="mt-2 text-[11px] text-faint">Image via Wikipedia / Wikimedia Commons. Licence on the file page.</p>}
      </div>
      <div>
        <p className="label text-gold">Chapter {index + 1}</p>
        <h2 className="mt-2 font-serif text-4xl text-ink md:text-5xl">{ch.heading}</h2>
        {isLoading ? <Spinner /> : error || !data ? <p className="mt-4 text-sm text-muted">This chapter could not be loaded.</p> : (
          <>
            <p className="mt-5 font-serif text-xl leading-relaxed text-[#c9c2b4]">{data.extract}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
              <Link to={`/article/${encodeURIComponent(ch.wiki)}`} className="border border-gold/50 px-4 py-2.5 text-gold-soft hover:bg-gold hover:text-bg">Read the article</Link>
              <a href={data.content_urls.desktop.page} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-muted hover:text-gold-soft">Wikipedia <LuExternalLink size={12} /></a>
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
  if (!story) return <div className="px-9 pt-20 text-center"><p className="font-serif text-3xl">Story not found</p><Link to="/stories" className="mt-4 inline-block text-gold-soft underline">Back to stories</Link></div>;

  return (
    <div>
      <div className="relative h-[460px] overflow-hidden border-b border-white/[0.07]">
        <SafeImage src={cover.data?.originalimage?.source ?? cover.data?.thumbnail?.source} alt={story.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/20" />
        <div className="relative mx-auto flex h-full max-w-[1100px] flex-col justify-end px-5 pb-12 md:px-9">
          <Link to="/stories" className="mb-6 flex items-center gap-2 text-xs text-muted hover:text-gold-soft"><LuArrowLeft size={14} /> All stories</Link>
          <p className="label mb-3 text-gold">{story.category}</p>
          <h1 className="font-serif text-5xl font-medium leading-[1.02] md:text-7xl">{story.title}</h1>
          <p className="mt-4 max-w-xl text-base text-[#c3bdb2]">{story.deck}</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1100px] px-5 md:px-9">
        {story.chapters.map((c, i) => <Chapter key={c.wiki} ch={c} index={i} />)}
      </div>
    </div>
  );
}
