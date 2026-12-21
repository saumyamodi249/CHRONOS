import { LuMapPin, LuHourglass, LuLandmark } from "react-icons/lu";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import { PERIODS, TOPICS } from "../../data/discover";
import SelectMenu from "../../components/common/SelectMenu";
import { useDiscoverBar } from "../../hooks/journey";

const field = "flex w-full min-w-0 items-center gap-2 border-b border-[var(--theme-border-strong)] py-2 md:w-auto md:flex-1 md:border-b-0 md:border-r md:px-2.5 md:py-1.5 md:last:border-r-0 lg:gap-3 lg:px-5 lg:py-2";
const input = "w-full min-w-0 bg-transparent text-sm text-[var(--theme-ink)] outline-none placeholder:text-[var(--theme-faint)] md:text-xs lg:text-sm";

export default function DiscoverBar() {
  const { local, setLocal, periodId, topicId, set, submit } = useDiscoverBar();

  return (
    <form onSubmit={submit} className="flex w-full max-w-4xl flex-col gap-1 rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-bar-bg)] p-3 backdrop-blur-md md:flex-row md:items-center md:p-1.5 lg:p-2">
      <label className={field}>
        <LuMapPin size={16} className="shrink-0 text-[var(--theme-gold)]" />
        <input value={local} onChange={(e) => setLocal(e.target.value)} placeholder="Place: New York" aria-label="Place" className={input} />
      </label>
      <div className={field}>
        <SelectMenu
          value={periodId}
          onChange={(v) => set({ periodId: v })}
          ariaLabel="Period"
          className="md:text-xs lg:text-sm"
          icon={<LuHourglass size={16} className="shrink-0 text-[var(--theme-gold)]" />}
          options={[{ value: "", label: "Any time" }, ...PERIODS.map((p) => ({ value: p.id, label: p.label }))]}
        />
      </div>
      <div className={field}>
        <SelectMenu
          value={topicId}
          onChange={(v) => set({ topicId: v })}
          ariaLabel="Topic"
          className="md:text-xs lg:text-sm"
          icon={<LuLandmark size={16} className="shrink-0 text-[var(--theme-gold)]" />}
          options={[{ value: "", label: "Any topic" }, ...TOPICS.map((t) => ({ value: t.id, label: t.label }))]}
        />
      </div>
      <button type="submit" className="group mt-2 flex w-full shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[var(--theme-gold)] px-5 py-2.5 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)] md:mt-0 md:w-auto md:px-3.5 md:py-2 lg:px-7 lg:py-3.5">
        Discover
        <LiaLongArrowAltRightSolid size={18} className="transition group-hover:translate-x-1" />
      </button>
    </form>
  );
}
