import { useParams } from "react-router-dom";
import { LuExternalLink } from "react-icons/lu";
import SafeImage from "../../components/common/SafeImage";
import Spinner from "../../components/common/Spinner";
import ErrorState from "../../components/common/ErrorState";
import SaveButton from "../../components/common/SaveButton";
import { useItem } from "../../services/queries";
import { paramToId } from "../../utils/text";
import type { ArtifactRowProps } from "../../types/article";

function Row({ k, v }: ArtifactRowProps) {
  if (!v) return null;
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-[var(--theme-border-subtle)] py-3 text-sm">
      <dt className="label text-[var(--theme-faint)]">{k}</dt>
      <dd className="text-[var(--theme-ink-soft)]">{v}</dd>
    </div>
  );
}

export default function ArtifactPage() {
  const { id: param = "" } = useParams();
  const id = paramToId(param);
  const { data: item, isLoading, error, refetch } = useItem(id);

  if (isLoading) return <div className="flex min-h-[60vh] items-center justify-center"><Spinner /></div>;
  if (error || !item) {
    return (
      <div className="mx-auto max-w-2xl px-5 pt-20">
        <ErrorState title="This record could not be opened" error={error ?? new Error("It is not in the cache. Open it again from a search result, or visit the source site.")} onRetry={() => refetch()} />
      </div>
    );
  }

  const typeLabel = { photograph: "Photograph or document", artifact: "Artwork or artifact", article: "Article" }[item.type];
  const dateLabel = item.dateKind === "created" ? "Date made" : item.dateKind === "event" ? "Event date" : "Date";

  return (
    <div className="grid gap-6 pt-6 md:gap-8 md:pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:pt-10">
      <div className="overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]">
        <SafeImage src={item.fullImageUrl ?? item.imageUrl} alt={item.title} className="max-h-[55vh] w-full object-contain md:max-h-[68vh] lg:max-h-[78vh]" />
      </div>
      <div>
        <p className="label text-[var(--theme-gold)]">{typeLabel} · {item.source}</p>
        <h1 className="mt-3 font-serif text-3xl font-medium leading-tight text-[var(--theme-ink)] md:text-4xl lg:text-5xl">{item.title}</h1>
        {item.description && <p className="mt-5 text-sm leading-7 text-[var(--theme-ink-soft)]">{item.description}</p>}

        <dl className="mt-8 border-t border-[var(--theme-border-subtle)]">
          <Row k={dateLabel} v={item.date} />
          <Row k="Creator" v={item.creator} />
          <Row k="Place" v={item.location} />
          <Row k="Source" v={item.source} />
          <Row k="Credit" v={item.credit} />
          <Row k="Licence" v={item.license} />
        </dl>

        {item.dateKind === "created" && (
          <p className="mt-5 text-xs leading-5 text-[var(--theme-faint)]">This is when the object or image was made, not necessarily when the event it shows took place.</p>
        )}

        <div className="mt-8 flex flex-wrap gap-4">
          <SaveButton item={item} variant="full" />
          <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-[10px] border border-[var(--theme-border-strong)] px-5 py-3 text-xs font-medium hover:border-[var(--theme-gold)]">
            View at source <LuExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
