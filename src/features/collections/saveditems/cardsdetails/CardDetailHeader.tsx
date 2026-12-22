import { Link } from "react-router-dom";
import { LiaLongArrowAltLeftSolid } from "react-icons/lia";
import { useCollectionFolder } from "../../../../hooks/collectionsSaved";

export default function CardDetailHeader() {
  const f = useCollectionFolder();

  return (
    <div className="border-b border-[var(--theme-border-subtle)] pb-6 md:pb-8">
      <div className="flex items-start gap-3">
        <Link
          to="/collections"
          onClick={f.handleBack}
          aria-label="Back to collections"
          className="mt-2.5 inline-flex shrink-0 items-center text-[var(--theme-muted)] transition hover:-translate-x-0.5 hover:text-[var(--theme-gold-soft)] md:mt-4"
        >
          <LiaLongArrowAltLeftSolid size={24} />
        </Link>
        <div>
          <h1 className="font-serif text-3xl font-medium leading-[1.06] text-[var(--theme-ink)] md:text-5xl">
            {f.title}
          </h1>
          <p className="mt-2 text-xs tabular-nums text-[var(--theme-muted)] md:text-sm">
            {f.folderItems.length} {f.folderItems.length === 1 ? "saved item" : "saved items"}
          </p>
        </div>
      </div>
    </div>
  );
}
