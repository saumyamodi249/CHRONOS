import CardSkeletons from "../../components/common/CardSkeletons";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { ItemGrid } from "../../components/cards/ItemCard";
import { useArchiveContext } from "../../hooks/archive";
import { EUROPEANA_KEY } from "../../services/api/europeana";
import ArchivePagination from "./ArchivePagination";

export default function ArchiveResults() {
  const { source, q, page, totalPages, setPage, active } = useArchiveContext();

  if (!q.trim()) {
    return (
      <div className="pt-8">
        <EmptyState
          title="Search the archive"
          hint="Try a place, monument, or subject like “Taj Mahal” or “Rome”."
        />
      </div>
    );
  }

  if (source === "europeana" && !EUROPEANA_KEY) {
    return (
      <div className="pt-8">
        <EmptyState
          title="Europeana is switched off"
          hint="Add a free key as VITE_EUROPEANA_KEY in your .env file and restart the dev server."
        />
      </div>
    );
  }

  return (
    <div className="pt-8">
      {active.isLoading ? (
        <CardSkeletons count={8} />
      ) : active.error ? (
        <ErrorState error={active.error} onRetry={() => active.refetch()} />
      ) : (active.data?.items.length ?? 0) === 0 ? (
        <>
          <EmptyState
            title="No records with images found"
            hint="Try a simpler word, remove the year range, or switch source."
          />
          {page > 1 && (
            <ArchivePagination page={page} totalPages={totalPages} onPage={setPage} hasMore={false} />
          )}
        </>
      ) : (
        <>
          <ItemGrid items={active.data!.items} />
          <ArchivePagination
            page={page}
            totalPages={totalPages}
            onPage={setPage}
            hasMore={active.data!.hasMore}
            total={!active.data!.hasMore && page === 1 ? active.data!.items.length : active.data!.total}
          />
        </>
      )}
    </div>
  );
}
