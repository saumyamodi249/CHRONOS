import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useWikiSummary } from "../../services/queries";
import { SafeImage } from "../common/ui";
import { truncate } from "../../utils/text";

/** Card whose image and description come live from a Wikipedia article. */
export default function WikiImageCard({ title, label, to, height = "h-[330px]", blurb }: {
  title: string; label?: string; to: string; height?: string; blurb?: string;
}) {
  const { data } = useWikiSummary(title);
  const img = data?.originalimage?.source ?? data?.thumbnail?.source;
  return (
    <Link to={to} className={`group relative block overflow-hidden rounded-lg border border-[var(--theme-border-subtle)] ${height}`}>
      <SafeImage src={data?.thumbnail?.source ?? img} alt={label ?? title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-[var(--theme-scrim-mid)] to-[var(--theme-scrim-top)]" />
      <div className="absolute bottom-0 p-5">
        <h3 className="font-serif text-2xl font-medium leading-tight text-white md:text-3xl">{label ?? title}</h3>
        <p className="mt-2 text-xs leading-5 text-[var(--theme-overlay-text)]">{truncate(blurb ?? data?.description ?? data?.extract, 110)}</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[var(--theme-gold-soft)]">Explore <LuArrowRight size={13} className="transition group-hover:translate-x-1" /></div>
      </div>
    </Link>
  );
}
