import { SectionHeading, CardSkeletons, ErrorState } from "../../components/common/ui";
import ItemCard from "../../components/cards/ItemCard";
import { useOnThisDay } from "../../services/queries";
import { formatYear } from "../../utils/year";

export default function TodaySection() {
  const { data, isLoading, error, refetch } = useOnThisDay();
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow={`Today in history · ${today}`} title="What happened on this day" description="Dated events from Wikipedia's “On this day” feed." />
      {isLoading ? <CardSkeletons count={4} /> : error ? <ErrorState error={error} onRetry={() => refetch()} /> : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4 md:gap-5 lg:grid-cols-4">
          {(data ?? []).slice(0, 8).map((item) => (
            <div key={item.id + item.year} className="flex flex-col">
              <p className="mb-2 font-serif text-2xl font-medium text-[var(--theme-gold)]/80 md:mb-3 md:text-3xl lg:text-4xl">{item.year !== undefined ? formatYear(item.year) : ""}</p>
              <ItemCard item={item} aspect="aspect-[16/10]" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
