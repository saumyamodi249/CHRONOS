import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";
import SectionHeading from "../../components/common/SectionHeading";
import CardSkeletons from "../../components/common/CardSkeletons";
import ErrorState from "../../components/common/ErrorState";
import ItemCard from "../../components/cards/ItemCard";
import { useOnThisDay } from "../../services/queries";
import { formatYear } from "../../utils/year";
import { titleToSlug } from "../../utils/text";

export default function TodaySection() {
  const { data, isLoading, error, refetch } = useOnThisDay();
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading
        eyebrow={`Today in history · ${today}`}
        title="What happened on this day"
        description="Dated events from Wikipedia's “On this day” feed."
        action={
          <Link to="/today" className="flex items-center gap-1 text-sm font-medium text-[var(--theme-gold-soft)] underline underline-offset-4 hover:text-[var(--theme-gold)]">
            View all <LuChevronRight size={15} />
          </Link>
        }
      />
      {isLoading ? <CardSkeletons count={4} /> : error ? <ErrorState error={error} onRetry={() => refetch()} /> : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {(data ?? []).slice(0, 8).map((item) => (
            <div key={item.id + item.year} className="flex flex-col">
              <p className="mb-2 font-serif text-2xl font-medium text-[var(--theme-gold)]/80 md:mb-3 md:text-3xl lg:text-4xl">{item.year !== undefined ? formatYear(item.year) : ""}</p>
              <ItemCard
                item={item}
                aspect="aspect-[16/10]"
                to={`/journey/today/${titleToSlug(item.id.replace(/^wiki:/, ""))}`}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
