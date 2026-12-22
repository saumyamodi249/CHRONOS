import { Link } from "react-router-dom";
import { LuExternalLink } from "react-icons/lu";
import SaveButton from "../../../components/common/SaveButton";
import Spinner from "../../../components/common/Spinner";
import { useArticle } from "../../../hooks/records";
import { isSectionHeading } from "../../../utils/records";

export default function ArticleBody() {
  const { summary, item, body, isExtractLoading } = useArticle();

  return (
    <div className="pt-10">
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <SaveButton item={item} variant="full" />
        <a
          href={summary.content_urls.desktop.page}
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
          className="flex items-center gap-2 rounded-[10px] border border-[var(--theme-border-strong)] px-5 py-3 text-xs font-medium hover:border-[var(--theme-gold)]"
        >
          Read on Wikipedia <LuExternalLink size={13} />
        </a>
        {summary.coordinates && (
          <Link
            to={`/world-through-time?lat=${summary.coordinates.lat}&lon=${summary.coordinates.lon}&name=${encodeURIComponent(summary.title)}`}
            className="px-2 py-3 text-xs font-medium text-[var(--theme-gold-soft)] hover:underline"
          >
            Open the World map
          </Link>
        )}
      </div>

      <p className="font-serif text-xl leading-relaxed text-[var(--theme-ink)] md:text-2xl lg:text-[28px]">{summary.extract}</p>

      <div className="mt-6 space-y-5 font-serif text-[17px] leading-[1.75] text-[var(--theme-ink-soft)] md:mt-8 md:space-y-6 md:text-[19px] md:leading-[1.8]">
        {isExtractLoading ? (
          <Spinner label="Loading full text" />
        ) : (
          body.slice(1).map((p, i) =>
            isSectionHeading(p) ? (
              <h3 key={i} className="pt-4 font-serif text-2xl font-medium text-[var(--theme-ink)] md:text-3xl">{p}</h3>
            ) : (
              <p key={i}>{p}</p>
            )
          )
        )}
      </div>
    </div>
  );
}
