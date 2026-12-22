import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";

export default function PrevNext() {
  const t = usePersonalTimeline();

  return (
    <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
      <button
        type="button"
        onClick={() => t.stepDeck(-1)}
        className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0C0C0F] px-3.5 text-xs font-medium text-[var(--theme-ink)] transition hover:border-[#C8A96E]/45 hover:text-[#D8B979]"
      >
        <LuArrowLeft size={14} />
        <div>Earlier</div>
      </button>

      <button
        type="button"
        onClick={() => t.stepDeck(1)}
        className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#C8A96E] px-4 text-xs font-semibold text-[#08080A] transition hover:bg-[#D8B979]"
      >
        <div>Later</div>
        <LuArrowRight size={14} />
      </button>
    </div>
  );
}
