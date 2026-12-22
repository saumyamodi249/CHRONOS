import { Link } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import SafeImage from "../../components/common/SafeImage";
import { useStoryDetail } from "../../hooks/stories";
import StoryChapter from "./StoryChapter";

export default function StoryPage() {
  const { story, coverImage } = useStoryDetail();

  if (!story) {
    return (
      <div className="px-9 pt-20 text-center">
        <p className="font-serif text-3xl font-medium">Story not found</p>
        <Link to="/stories" className="mt-4 inline-block text-xs font-medium text-[var(--theme-gold-soft)] underline">
          Back to stories
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/stories"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--theme-muted)] transition hover:text-[var(--theme-gold-soft)] md:text-base"
      >
        <LuArrowLeft size={16} /> All stories
      </Link>

      <div className="relative h-[340px] overflow-hidden border-b border-[var(--theme-border-subtle)] md:h-[440px] lg:h-[520px]">
        <SafeImage src={coverImage} alt={story.title} eager className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/60 to-[var(--theme-bg)]/20" />
        <div className="relative flex h-full max-w-[1100px] flex-col justify-end px-4 pb-8 md:px-10 md:pb-12">
          <p className="label mb-2 text-[var(--theme-gold)] md:mb-3">{story.category}</p>
          <h1 className="font-serif text-4xl font-medium leading-[1.02] text-[var(--theme-ink)] md:text-6xl lg:text-7xl">
            {story.title}
          </h1>
          <p className="mt-3 max-w-xl text-sm text-[var(--theme-ink-soft)] md:mt-4 md:text-base">{story.deck}</p>
        </div>
      </div>

      <div>
        {story.chapters.map((c, i) => (
          <StoryChapter key={c.wiki} ch={c} index={i} />
        ))}
      </div>
    </div>
  );
}
