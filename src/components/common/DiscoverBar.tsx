import { useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { LuMapPin, LuHourglass, LuLandmark, LuArrowRight } from "react-icons/lu";
import { PERIODS } from "../../data/periods";
import { TOPICS } from "../../data/topics";
import { useExplorerStore } from "../../store/useExplorerStore";

const field = "flex w-full items-center gap-3 border-b border-white/15 py-3 md:border-b-0 md:border-r md:px-5 md:last:border-r-0";
const input = "w-full bg-transparent text-sm text-ink outline-none placeholder:text-faint";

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
    <form onSubmit={submit} className="flex w-full max-w-4xl flex-col gap-1 rounded-[10px] border border-white/15 bg-black/55 p-3 backdrop-blur-md md:flex-row md:items-center md:p-2">
      <label className={field}>
        <LuMapPin size={16} className="shrink-0 text-gold" />
        <input value={local} onChange={(e) => setLocal(e.target.value)} placeholder="Choose a place: Ahmedabad, Rome, Egypt" aria-label="Place" className={input} />
      </label>
      <label className={field}>
        <LuHourglass size={16} className="shrink-0 text-gold" />
        <select value={periodId} onChange={(e) => set({ periodId: e.target.value })} aria-label="Period" className={`${input} bg-[#0f1013]`}>
          <option value="">Any time</option>
          {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </label>
      <label className={field}>
        <LuLandmark size={16} className="shrink-0 text-gold" />
        <select value={topicId} onChange={(e) => set({ topicId: e.target.value })} aria-label="Topic" className={`${input} bg-[#0f1013]`}>
          <option value="">Any topic</option>
          {TOPICS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      <button type="submit" className="group mt-2 flex items-center justify-center gap-2 rounded-[10px] bg-gold px-7 py-3.5 text-xs font-semibold text-[#101012] transition hover:bg-gold-soft md:mt-0">
        Discover its past
        <LuArrowRight size={14} className="transition group-hover:translate-x-1" />
      </button>
    </form>
  );
}
