import { Link } from "react-router-dom";
import { LuBookmark, LuPlus } from "react-icons/lu";
import SafeImage from "../../../../components/common/SafeImage";
import { linkFor } from "../../../../components/cards/ItemCard";
import { useCollectionsBentoCard } from "../../../../hooks/collectionsSaved";
import type { CollectionsBentoCardProps } from "../../../../types/collectionsSaved";
import PlusCollection from "./PlusCollection";

export default function CardDetail({ record }: CollectionsBentoCardProps) {
  const b = useCollectionsBentoCard(record);
  const { item } = b;

  return (
    <>
      <article className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] transition hover:border-[var(--theme-gold)]/40">
        {/* Full-bleed image + scrim + link */}
        <Link
          to={linkFor(item, b.basePath)}
          state={item.sourceId === "wikipedia" ? { wikiTitle: item.id.replace(/^wiki:/, "") } : undefined}
          className="absolute inset-0 overflow-hidden rounded-[10px]"
        >
          <SafeImage
            src={item.imageUrl}
            alt={item.title}
            className="h-full w-full object-cover object-[center_20%] transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 transition duration-300 group-hover:from-black group-hover:via-black/60" />
        </Link>

        {/* Top Floating Controls */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-10 flex items-start justify-between gap-2">
          {b.eraLabel ? (
            <div className="pointer-events-auto font-serif text-xl font-semibold leading-tight tabular-nums text-[var(--theme-gold-soft)] drop-shadow sm:text-2xl">
              {b.eraLabel}
            </div>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              void b.removeCard();
            }}
            aria-label={
              b.activeCollection
                ? `Remove ${item.title} from ${b.activeCollection.name}`
                : `Remove ${item.title} from saved items`
            }
            title={b.activeCollection ? `Remove from ${b.activeCollection.name}` : "Remove from saved"}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-[var(--theme-gold)]/45 bg-[var(--theme-bar-bg)] text-[var(--theme-gold)] backdrop-blur-md transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-on-gold)]"
          >
            <LuBookmark size={14} className="fill-current" />
          </button>
        </div>

        {/* Bottom Overlay (Hover-Reveal) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4">
          <Link
            to={linkFor(item, b.basePath)}
            state={item.sourceId === "wikipedia" ? { wikiTitle: item.id.replace(/^wiki:/, "") } : undefined}
            className="pointer-events-auto block"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--theme-gold)]">
              {b.originLabel} · {b.badgeLabel}
            </div>
            <h3 className="mt-1 line-clamp-2 font-serif text-2xl font-medium leading-tight text-[var(--theme-ink)] transition group-hover:text-[var(--theme-gold-soft)]">
              {item.title}
            </h3>
          </Link>

          {/* Smooth Hover-Reveal (locked open when modal is open) */}
          <div
            className={`grid transition-[grid-template-rows] duration-300 ${
              b.modalOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] group-hover:grid-rows-[1fr]"
            }`}
          >
            <div className="overflow-hidden">
              {item.description && (
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--theme-ink-soft)]">{item.description}</p>
              )}

              {/* Assigned collection tags (max 3 lines with internal scroll) */}
              {b.assigned.length > 0 && (
                <div className="pointer-events-auto mt-3 flex max-h-[60px] flex-wrap items-center gap-1.5 overflow-y-auto pr-1">
                  {b.assigned.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-lg border border-[var(--theme-gold)]/35 bg-[var(--theme-gold)]/15 px-3 py-1 text-xs font-medium text-[var(--theme-gold-soft)]"
                    >
                      {c.name}
                    </div>
                  ))}
                </div>
              )}

              {/* "+ Collection" pill */}
              <div className="pointer-events-auto mt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    b.openModal();
                  }}
                  aria-expanded={b.modalOpen}
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1 text-xs font-medium backdrop-blur-md transition ${
                    b.modalOpen
                      ? "border-[var(--theme-gold)] bg-[var(--theme-gold)] text-[var(--theme-on-gold)]"
                      : "border-[var(--theme-border)] bg-[var(--theme-bar-bg)] text-[var(--theme-ink)] hover:border-[var(--theme-gold)]/50 hover:text-[var(--theme-gold-soft)]"
                  }`}
                >
                  <LuPlus size={12} />
                  <div>Collection</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <PlusCollection record={record} />
    </>
  );
}
