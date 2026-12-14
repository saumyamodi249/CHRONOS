import { Link } from "react-router-dom";
import type { HistoricalItem } from "../../types";
import { SafeImage } from "../common/ui";
import SaveButton from "../common/SaveButton";
import { idToParam, truncate } from "../../utils/text";

export const linkFor = (item: HistoricalItem) =>
  item.sourceId === "wikipedia" ? `/article/${encodeURIComponent(item.id.replace(/^wiki:/, ""))}` : `/artifact/${idToParam(item.id)}`;

function dateBadge(item: HistoricalItem) {
  if (item.dateKind === "created" && item.date) return `Made ${item.date}`;
  if (item.dateKind === "event" && item.date) return `Event ${item.date}`;
  if (item.dateKind === "topic") return "Article";
  return item.type === "article" ? "Article" : "Undated record";
}

export default function ItemCard({ item, aspect = "h-48" }: { item: HistoricalItem; aspect?: string }) {
  return (
    <article className="group relative flex h-full flex-1 flex-col overflow-hidden rounded-lg border border-white/[0.07] bg-card transition hover:border-gold/40">
      <Link to={linkFor(item)} className="flex flex-1 flex-col">
        <div className={`relative overflow-hidden ${aspect}`}>
          <SafeImage src={item.imageUrl} alt={item.title} className="h-full w-full object-cover object-[center_20%] transition duration-700 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="label mb-2 text-[9px] text-gold">{dateBadge(item)}</p>
          <h3 className="line-clamp-2 min-h-[3.25rem] font-serif text-[20px] leading-snug text-ink">{truncate(item.title, 90)}</h3>
          <p className="mt-4 line-clamp-3 min-h-[3.75rem] text-xs leading-5 text-muted">{item.description ? truncate(item.description, 120) : ""}</p>
          <p className="mt-auto pt-4 text-[11px] text-faint">{item.source}</p>
        </div>
      </Link>
      <div className="absolute right-3 top-3">
        <SaveButton item={item} />
      </div>
    </article>
  );
}

export function ItemGrid({ items }: { items: HistoricalItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((i) => (
        <ItemCard key={i.id} item={i} />
      ))}
    </div>
  );
}
