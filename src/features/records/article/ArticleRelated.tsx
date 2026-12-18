import SectionHeading from "../../../components/common/SectionHeading";
import Spinner from "../../../components/common/Spinner";
import { ItemGrid } from "../../../components/cards/ItemCard";
import { useArticle } from "../../../hooks/records";

export default function ArticleRelated() {
  const { related, isRelatedLoading } = useArticle();

  return (
    <div className="mt-20">
      <SectionHeading
        eyebrow="Related in the archive"
        title="Records that mention this topic"
        description="Historical artworks, photographs, and records connected to this topic across museum and archive collections."
      />
      {related.length ? (
        <ItemGrid items={related} />
      ) : isRelatedLoading ? (
        <Spinner />
      ) : (
        <p className="text-sm text-[var(--theme-muted)]">No related archive items found.</p>
      )}
    </div>
  );
}
