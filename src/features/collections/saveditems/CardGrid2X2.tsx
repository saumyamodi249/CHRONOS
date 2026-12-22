import { LuBookmark, LuFolder } from "react-icons/lu";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import SafeImage from "../../../components/common/SafeImage";
import type { CollectionFolderCardProps } from "../../../types/collectionsSaved";

export default function CardGrid2X2({
  title,
  items,
  isAll = false,
  onClick,
}: CollectionFolderCardProps) {
  const slots = [items[0], items[1], items[2], items[3]];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col text-left outline-none"
    >
      <div className="grid aspect-[4/3] w-full grid-cols-2 grid-rows-2 gap-0.5 overflow-hidden rounded-[10px] border border-[var(--theme-border-subtle)] bg-[var(--theme-border-subtle)] transition duration-300 group-hover:scale-[1.02] group-hover:border-[var(--theme-gold)]/50">
        {slots.map((record, idx) =>
          record ? (    
            <div key={record.id} className="relative h-full w-full overflow-hidden bg-[var(--theme-card-bg)]">
              <SafeImage
                src={record.item.imageUrl}
                alt={record.item.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div
              key={`empty-${idx}`}
              className="flex h-full w-full items-center justify-center bg-[var(--theme-card-bg)] text-[var(--theme-border-strong)]"
            >
              <LuBookmark size={16} strokeWidth={1.5} />
            </div>
          )
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 px-0.5">
        {isAll ? (
          <LuBookmark size={15} className="shrink-0 text-[var(--theme-gold)]" />
        ) : (
          <LuFolder size={15} className="shrink-0 text-[var(--theme-gold)]" />
        )}
        <div className="truncate font-serif text-xl font-medium text-[var(--theme-ink)] transition group-hover:text-[var(--theme-gold-soft)]">
          {title}
        </div>
        <LiaLongArrowAltRightSolid size={20} className="shrink-0 text-[var(--theme-gold-soft)] transition group-hover:translate-x-1" />
      </div>
      <div className="mt-0.5 px-0.5 text-xs tabular-nums text-[var(--theme-muted)]">
        {items.length} {items.length === 1 ? "item" : "items"}
      </div>
    </button>
  );
}
