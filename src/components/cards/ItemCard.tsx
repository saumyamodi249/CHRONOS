import { Link, useLocation } from "react-router-dom";
import type { HistoricalItem } from "../../types";
import SafeImage from "../common/SafeImage";
import SaveButton from "../common/SaveButton";
import { idToParam, titleToSlug } from "../../utils/text";

const SECTIONS = new Set([
  "journey",
  "discover",
  "timeline",
  "world-through-time",
  "archive",
  "empires-and-kingdoms",
  "stories",
  "collections",
]);

export const linkFor = (item: HistoricalItem, basePath = "") =>
  item.sourceId === "wikipedia"
    ? `${basePath}/article/${titleToSlug(item.id.replace(/^wiki:/, ""))}`
    : `${basePath}/artifact/${idToParam(item.id)}`;

function dateBadge(item: HistoricalItem) {
  if (item.dateKind === "created" && item.date) return `Made ${item.date}`;
  if (item.dateKind === "event" && item.date) return `Event ${item.date}`;
  if (item.dateKind === "topic") return "Article";
  return item.type === "article" ? "Article" : "Undated record";
}

export default function ItemCard({ item, aspect = "aspect-[16/10]", subgrid = false, to }: { item: HistoricalItem; aspect?: string; subgrid?: boolean; to?: string }) {
  const { pathname } = useLocation();
  const section = pathname.split("/")[1];
  const basePath = section && SECTIONS.has(section) ? `/${section}` : "";
  return (
    <article className={`group relative overflow-hidden rounded-lg border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] transition hover:border-[var(--theme-gold)]/40 ${subgrid ? "row-span-4 grid h-full grid-rows-subgrid" : "flex h-full flex-col"}`}>
      <Link
        to={to ?? linkFor(item, basePath)}
        state={item.sourceId === "wikipedia" ? { wikiTitle: item.id.replace(/^wiki:/, "") } : undefined}
        className="contents"
      >
        <div className={`relative overflow-hidden ${aspect}`}>
          <SafeImage src={item.imageUrl} alt={item.title} className="h-full w-full object-cover object-[center_20%] transition duration-700 group-hover:scale-105" />
        </div>
        <p className="label line-clamp-2 px-3.5 pt-3 text-[var(--theme-gold)] md:px-4 md:pt-4">{dateBadge(item)}</p>
        <h3 className="line-clamp-2 px-3.5 pt-1.5 font-serif text-lg font-medium leading-snug text-[var(--theme-ink)] md:px-4 md:pt-2 md:text-xl">{item.title}</h3>
        <p className="mb-3.5 line-clamp-4 px-3.5 pt-1.5 text-xs leading-5 text-[var(--theme-muted)] md:mb-4 md:px-4 md:pt-2">{item.description ?? ""}</p>
      </Link>
      <div className="absolute right-3 top-3">
        <SaveButton item={item} />
      </div>
    </article>
  );
}

export function ItemGrid({ items }: { items: HistoricalItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 [&>*]:mb-5">
      {items.map((i) => (
        <ItemCard key={i.id} item={i} subgrid />
      ))}
    </div>
  );
}
