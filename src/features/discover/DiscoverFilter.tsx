import SelectMenu from "../../components/common/SelectMenu";
import { PERIODS, TOPICS } from "../../data/discover";
import { useDiscoverFilters } from "../../hooks/discover";

const field = "h-10 rounded-[10px] border border-[var(--theme-border)] px-3 text-sm outline-none focus:border-[var(--theme-gold)]/60 md:h-11 lg:h-12";

export default function DiscoverFilter() {
  const { place, setPlace, free, setFree, periodId, topicId, update, submit } = useDiscoverFilters();

  return (
    <form onSubmit={submit} className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3 lg:grid-cols-5">
      <input
        value={place}
        onChange={(e) => setPlace(e.target.value)}
        placeholder="Search a place, e.g. Rome"
        aria-label="Place"
        className={`${field} bg-[var(--theme-input-fill)] lg:px-4`}
      />
      <input
        value={free}
        onChange={(e) => setFree(e.target.value)}
        placeholder="Keyword (optional)"
        aria-label="Keyword"
        className={`${field} bg-[var(--theme-input-fill)] lg:px-4`}
      />
      <SelectMenu
        value={periodId}
        onChange={(v) => update({ period: v })}
        ariaLabel="Period"
        className={`${field} bg-[var(--theme-card-bg)]`}
        options={[{ value: "", label: "Any time" }, ...PERIODS.map((p) => ({ value: p.id, label: p.label }))]}
      />
      <SelectMenu
        value={topicId}
        onChange={(v) => update({ topic: v })}
        ariaLabel="Topic"
        className={`${field} bg-[var(--theme-card-bg)]`}
        options={[{ value: "", label: "Any topic" }, ...TOPICS.map((t) => ({ value: t.id, label: t.label }))]}
      />
      <button className="h-10 rounded-[10px] bg-[var(--theme-gold)] px-6 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)] md:col-span-2 md:h-11 lg:col-span-1 lg:h-12 lg:px-8">
        Discover
      </button>
    </form>
  );
}
