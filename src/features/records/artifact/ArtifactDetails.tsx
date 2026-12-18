import { LuExternalLink } from "react-icons/lu";
import SaveButton from "../../../components/common/SaveButton";
import { useArtifact } from "../../../hooks/records";

export default function ArtifactDetails() {
  const { item, typeLabel, rows } = useArtifact();

  return (
    <div>
      <p className="label text-[var(--theme-gold)]">{typeLabel} · {item.source}</p>
      <h1 className="mt-3 font-serif text-3xl font-medium leading-tight text-[var(--theme-ink)] md:text-4xl lg:text-5xl">{item.title}</h1>
      {item.description && <p className="mt-5 text-sm leading-7 text-[var(--theme-ink-soft)]">{item.description}</p>}

      <dl className="mt-8 border-t border-[var(--theme-border-subtle)]">
        {rows.map(({ keys, values }) =>
          values ? (
            <div key={keys} className="grid grid-cols-[110px_1fr] gap-4 border-b border-[var(--theme-border-subtle)] py-3 text-sm">
              <dt className="label text-[var(--theme-faint)]">{keys}</dt>
              <dd className="text-[var(--theme-ink-soft)]">{values}</dd>
            </div>
          ) : null
        )}
      </dl>

      {item.dateKind === "created" && (
        <p className="mt-5 text-xs leading-5 text-[var(--theme-faint)]">
          This is when the object or image was made, not necessarily when the event it shows took place.
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-4">
        <SaveButton item={item} variant="full" />
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-[10px] border border-[var(--theme-border-strong)] px-5 py-3 text-xs font-medium hover:border-[var(--theme-gold)]"
        >
          View at source <LuExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}
