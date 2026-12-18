import CardSkeletons from "../../components/common/CardSkeletons";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { ItemGrid } from "../../components/cards/ItemCard";
import type { DiscoverySectionProps } from "../../types/discover";

export default function DiscoverySection({ title, subtitle, q, limit }: DiscoverySectionProps) {
  const items = (q.data?.items ?? []).slice(0, limit ?? 100);
  return (
    <section className="mt-10 md:mt-12 lg:mt-14">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 md:mb-5">
        <h2 className="font-serif text-xl font-medium text-[var(--theme-ink)] md:text-2xl lg:text-3xl">{title}</h2>
        <p className="text-xs text-[var(--theme-faint)]">
          {subtitle}
          {q.data?.total ? ` · ${q.data.total.toLocaleString()} matches` : ""}
        </p>
      </div>
      {q.isLoading ? (
        <CardSkeletons count={4} />
      ) : q.error ? (
        <ErrorState error={q.error} onRetry={() => q.refetch()} />
      ) : items.length === 0 ? (
        <EmptyState title="Nothing found here" hint="Try a broader place name, another period, or remove the topic." />
      ) : (
        <ItemGrid items={items} />
      )}
    </section>
  );
}
