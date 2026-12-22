import { Link } from "react-router-dom";
import { LuExternalLink } from "react-icons/lu";
import SafeImage from "../../components/common/SafeImage";
import Spinner from "../../components/common/Spinner";
import SaveButton from "../../components/common/SaveButton";
import { useStoryChapter } from "../../hooks/stories";
import type { StoryChapter as StoryChapterType } from "../../types/stories";

export default function StoryChapter({ ch, index }: { ch: StoryChapterType; index: number }) {
  const { data, isLoading, error, imageUrl, articlePath, item } = useStoryChapter(ch);
  const flip = index % 2 === 1;

  return (
    <section
      className={`flex flex-col gap-6 border-t border-[var(--theme-border-subtle)] py-8 md:gap-8 md:py-10 xl:items-stretch xl:gap-14 xl:py-14 ${
        flip ? "xl:flex-row-reverse" : "xl:flex-row"
      }`}
    >
      <div className="relative mx-auto w-full max-w-[440px] shrink-0 xl:mx-0 xl:min-h-[260px] xl:w-[42%] xl:max-w-[520px]">
        <SafeImage
          src={imageUrl}
          alt={ch.heading}
          className="aspect-[4/3] w-full rounded-lg object-cover object-[center_15%] xl:aspect-auto xl:absolute xl:inset-0 xl:h-full"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="label text-[var(--theme-gold)]">Chapter {index + 1}</p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium text-[var(--theme-ink)] md:mt-2 md:text-3xl lg:text-4xl">
          {ch.heading}
        </h2>
        {isLoading ? (
          <Spinner />
        ) : error || !data ? (
          <p className="mt-4 text-sm text-[var(--theme-muted)]">This chapter could not be loaded.</p>
        ) : (
          <>
            <p className="mt-3 font-serif text-base leading-relaxed text-[var(--theme-ink-soft)] md:mt-4 md:text-lg lg:mt-5 lg:text-xl">
              {data.extract}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium md:mt-6 md:gap-4">
              <Link
                to={articlePath}
                className="rounded-[10px] border border-[var(--theme-gold)]/50 px-4 py-2.5 text-[var(--theme-gold-soft)] hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]"
              >
                Read the article
              </Link>
              <a
                href={data.content_urls.desktop.page}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center gap-1 text-[var(--theme-muted)] hover:text-[var(--theme-gold-soft)]"
              >
                Wikipedia <LuExternalLink size={12} />
              </a>
              {item && <SaveButton item={item} />}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
