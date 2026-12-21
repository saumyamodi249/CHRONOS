import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import type { ArchivePagerProps } from "../../types/archive";

const pageBtn = "rounded-[10px] p-2 transition enabled:hover:text-[var(--theme-gold)] disabled:opacity-30";

export default function ArchivePagination({ page, onPage, hasMore, total }: ArchivePagerProps) {
  return (
    <div className="mt-10 flex items-center justify-center gap-5 text-sm text-[var(--theme-muted)]">
      <button aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className={pageBtn}>
        <LuChevronLeft size={18} />
      </button>
      <div>
        Page {page}
        {total ? ` · ${total.toLocaleString()} results` : ""}
      </div>
      <button aria-label="Next page" disabled={!hasMore} onClick={() => onPage(page + 1)} className={pageBtn}>
        <LuChevronRight size={18} />
      </button>
    </div>
  );
}
