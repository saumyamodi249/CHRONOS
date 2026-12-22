import { Link } from "react-router-dom";
import { LuExternalLink } from "react-icons/lu";
import SafeImage from "../../components/common/SafeImage";
import Spinner from "../../components/common/Spinner";
import { useTimelineDetail } from "../../hooks/timeline";

export default function TimelineDetail() {
  const detail = useTimelineDetail();

  if (!detail) {
    return <p className="mt-8 text-sm text-[var(--theme-muted)]">Select an event on the timeline.</p>;
  }

  return (
    <div className="mt-8 flex flex-col gap-6 rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] p-5 md:gap-8 md:p-8 xl:flex-row-reverse xl:items-stretch xl:gap-12">
      <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-lg border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] sm:h-64 md:h-[300px] xl:h-auto xl:min-h-[260px] xl:w-[44%] xl:max-w-[520px]">
        <SafeImage src={detail.imageUrl} alt={detail.title} eager className="h-full w-full object-cover xl:absolute xl:inset-0" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 [&>*]:leading-none">
            <div className="label text-[var(--theme-gold)]">{detail.subject}</div>
            <div className="text-xs text-[var(--theme-divider)]">·</div>
            <div className="label text-[var(--theme-gold)]">{detail.region}</div>
            <div className="text-xs text-[var(--theme-divider)]">·</div>
            <div className="font-serif text-lg font-medium -translate-y-[3px] text-[var(--theme-gold-soft)]">{detail.yearText}</div>
            {detail.approx && <div className="text-xs text-[var(--theme-faint)]">(estimated)</div>}
          </div>

          <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-[var(--theme-ink)] md:mt-2 md:text-3xl lg:text-4xl">
            {detail.title}
          </h3>

          {detail.isLoading && <Spinner />}
          {detail.error && <p className="mt-4 text-sm text-[var(--theme-muted)]">Could not load the Wikipedia summary right now.</p>}
          {!detail.isLoading && !detail.error && (
            <p className="mt-3 font-serif text-base leading-relaxed text-[var(--theme-ink-soft)] md:mt-4 md:text-lg lg:mt-5 lg:text-xl">
              {detail.summary}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--theme-border-subtle)] pt-5 text-xs font-medium">
          <Link to={detail.articlePath} className="rounded-[10px] border border-[var(--theme-gold)]/50 px-4 py-2.5 text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">
            Read more
          </Link>
          <Link to={detail.discoverPath} className="rounded-[10px] border border-[var(--theme-border-strong)] px-4 py-2.5 text-[var(--theme-ink)] transition hover:border-[var(--theme-gold)]">
            Find archive items
          </Link>
          {detail.wikiPageUrl && (
            <a href={detail.wikiPageUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="flex items-center gap-1 py-2.5 text-[var(--theme-muted)] hover:text-[var(--theme-gold-soft)] md:ml-auto">
              Source: Wikipedia <LuExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
