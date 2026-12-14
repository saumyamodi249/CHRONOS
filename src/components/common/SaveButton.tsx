import { LuBookmark, LuBookmarkCheck } from "react-icons/lu";
import { useLiveQuery } from "dexie-react-hooks";
import { db, toggleSaved } from "../../lib/db";
import type { HistoricalItem } from "../../types";

export default function SaveButton({ item, variant = "icon" }: { item: HistoricalItem; variant?: "icon" | "full" }) {
  const saved = useLiveQuery(() => db.saved.get(item.id), [item.id]);
  const isSaved = !!saved;
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    void toggleSaved(item);
  };

  if (variant === "full") {
    return (
      <button onClick={onClick} className={`flex items-center gap-2 rounded-[10px] border px-5 py-3 text-xs transition ${isSaved ? "border-gold bg-gold/15 text-gold-soft" : "border-white/20 text-ink hover:border-gold"}`}>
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
      className="rounded-[10px] border border-white/20 bg-black/60 p-2 text-white backdrop-blur transition hover:border-gold"
    >
      {isSaved ? <LuBookmarkCheck size={15} className="text-gold-soft" /> : <LuBookmark size={15} />}
    </button>
  );
}
