import { useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { LuMapPin, LuHourglass, LuLandmark, LuArrowRight } from "react-icons/lu";
import { PERIODS } from "../../data/periods";
import { TOPICS } from "../../data/topics";
import { useExplorerStore } from "../../store/useExplorerStore";
import SelectMenu from "./SelectMenu";

const field = "flex w-full min-w-0 items-center gap-2 border-b border-[var(--theme-border-strong)] py-2 md:w-auto md:flex-1 md:border-b-0 md:border-r md:px-3 md:last:border-r-0 lg:gap-3 lg:px-5";
const input = "w-full min-w-0 bg-transparent text-xs text-[var(--theme-ink)] outline-none placeholder:text-[var(--theme-faint)] lg:text-sm";

export default function DiscoverBar() {
  const navigate = useNavigate();
  const { place, periodId, topicId, set } = useExplorerStore();
  const [local, setLocal] = useState(place);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    set({ place: local.trim() });
    const p = new URLSearchParams();
    if (local.trim()) p.set("place", local.trim());
    if (periodId) p.set("period", periodId);
    if (topicId) p.set("topic", topicId);
    navigate(`/discover?${p.toString()}`);
  };

  return (
    <form onSubmit={submit} className="flex w-full max-w-4xl flex-col gap-1 rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-bar-bg)] p-3 backdrop-blur-md md:flex-row md:items-center md:p-2">
      <label className={`${field} md:flex-[1.6]`}>
        <LuMapPin size={16} className="shrink-0 text-[var(--theme-gold)]" />
        <input value={local} onChange={(e) => setLocal(e.target.value)} placeholder="Choose a place: Ahmedabad, Rome, Egypt" aria-label="Place" className={input} />
      </label>
      <div className={field}>
        <LuHourglass size={16} className="shrink-0 text-[var(--theme-gold)]" />
        <SelectMenu
          value={periodId}
          onChange={(v) => set({ periodId: v })}
          ariaLabel="Period"
          direction="up"
          className="text-xs lg:text-sm"
          options={[{ value: "", label: "Any time" }, ...PERIODS.map((p) => ({ value: p.id, label: p.label }))]}
        />
      </div>
      <div className={field}>
        <LuLandmark size={16} className="shrink-0 text-[var(--theme-gold)]" />
        <SelectMenu
          value={topicId}
          onChange={(v) => set({ topicId: v })}
          ariaLabel="Topic"
          direction="up"
          className="text-xs lg:text-sm"
          options={[{ value: "", label: "Any topic" }, ...TOPICS.map((t) => ({ value: t.id, label: t.label }))]}
        />
      </div>
      <button type="submit" className="group mt-2 flex w-full shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[var(--theme-gold)] px-5 py-2.5 text-xs font-semibold text-[var(--theme-on-gold)] transition hover:bg-[var(--theme-gold-soft)] md:mt-0 md:w-auto md:px-4 md:py-2.5 lg:px-7 lg:py-3.5">
        Discover
        <LuArrowRight size={14} className="transition group-hover:translate-x-1" />
      </button>
    </form>
  );
}
