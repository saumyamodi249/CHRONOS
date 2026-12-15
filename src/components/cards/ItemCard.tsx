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

export default function ItemCard({ item, aspect = "h-48", subgrid = false }: { item: HistoricalItem; aspect?: string; subgrid?: boolean }) {
  return (
    <article className={`group relative overflow-hidden rounded-lg border border-white/[0.07] bg-card transition hover:border-gold/40 ${subgrid ? "row-span-4 grid h-full grid-rows-subgrid" : "flex h-full flex-col"}`}>
      <Link to={linkFor(item)} className="contents">
        <div className={`relative overflow-hidden ${aspect}`}>
          <SafeImage src={item.imageUrl} alt={item.title} className="h-full w-full object-cover object-[center_20%] transition duration-700 group-hover:scale-105" />
        </div>
        <p className="label px-4 pt-4 text-[9px] text-gold">{dateBadge(item)}</p>
        <h3 className="line-clamp-2 px-4 pt-2 font-serif text-[20px] leading-snug text-ink">{truncate(item.title, 90)}</h3>
        <p className="mb-4 line-clamp-4 px-4 pt-2 text-xs leading-5 text-muted">{item.description ? truncate(item.description, 185) : ""}</p>
      </Link>
      <div className="absolute right-3 top-3">
        <SaveButton item={item} />
      </div>
    </article>
  );
}

export function ItemGrid({ items }: { items: HistoricalItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-5 md:grid-cols-2 lg:grid-cols-4 [&>*]:mb-5">
      {items.map((i) => (
        <ItemCard key={i.id} item={i} subgrid />
      ))}
    </div>
  );
}
