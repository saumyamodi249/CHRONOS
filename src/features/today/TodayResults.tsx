import CardSkeletons from "../../components/common/CardSkeletons";
import ErrorState from "../../components/common/ErrorState";
import ItemCard from "../../components/cards/ItemCard";
import { useToday } from "../../hooks/today";
import { formatYear } from "../../utils/year";

export default function TodayResults() {
  const { data, isLoading, error, refetch } = useToday();

  return (
    <div className="pb-10 pt-8 md:pt-10">
      {isLoading ? (
        <CardSkeletons count={8} />
      ) : error ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {(data ?? []).map((item) => (
            <div key={item.id + item.year} className="flex flex-col">
              <div className="mb-2 font-serif text-2xl font-medium text-[var(--theme-gold)]/80 md:mb-3 md:text-3xl lg:text-4xl">
                {item.year !== undefined ? formatYear(item.year) : ""}
              </div>
              <ItemCard item={item} aspect="aspect-[16/10]" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
