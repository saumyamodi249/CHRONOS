import { LuBookmark, LuBookmarkCheck } from "react-icons/lu";
import { useLocation } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";
import { db, toggleSaved } from "../../lib/db";
import type { SaveButtonProps } from "../../types/common";

const SECTION_LABELS: Record<string, string> = {
  journey: "Journey",
  discover: "Discover",
  timeline: "Timeline",
  "world-through-time": "World Through Time",
  archive: "Archive",
  "empires-and-kingdoms": "Empires & Kingdoms",
  stories: "Stories",
  today: "Today",
};

function resolveSavedFrom(pathname: string): string | undefined {
  if (pathname.startsWith("/journey/stories")) return "Stories";
  if (pathname.startsWith("/journey/today")) return "Today";
  if (pathname.startsWith("/journey/empires-and-kingdoms")) return "Empires & Kingdoms";
  const seg = pathname.split("/")[1];
  return seg ? SECTION_LABELS[seg] : undefined;
}

export default function SaveButton({ item, variant = "icon" }: SaveButtonProps) {
  const { pathname } = useLocation();
  const saved = useLiveQuery(() => db.saved.get(item.id), [item.id]);
  const isSaved = !!saved;
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    void toggleSaved(item, resolveSavedFrom(pathname));
  };

  if (variant === "full") {
    return (
      <button onClick={onClick} className={`flex w-56 items-center justify-center gap-2 rounded-[10px] border px-5 py-3 text-xs font-medium transition ${isSaved ? "border-[var(--theme-gold)] bg-[var(--theme-gold)]/15 text-[var(--theme-gold-soft)]" : "border-[var(--theme-border-strong)] text-[var(--theme-ink)] hover:border-[var(--theme-gold)]"}`}>
        {isSaved ? <LuBookmarkCheck size={16} /> : <LuBookmark size={16} />}
        {isSaved ? "Saved to My Collection" : "Save to My Collection"}
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      aria-label={isSaved ? "Remove from My Collection" : "Save to My Collection"}
      aria-pressed={isSaved}
      className="rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-bar-bg)] p-2 text-white backdrop-blur transition hover:border-[var(--theme-gold)]"
    >
      {isSaved ? <LuBookmarkCheck size={15} className="text-[var(--theme-gold-soft)]" /> : <LuBookmark size={15} />}
    </button>
  );
}
