import { LuPlus } from "react-icons/lu";
import { useCollections } from "../../../hooks/collections";

export default function NewCollection() {
  const c = useCollections();

  return (
    <div className="w-full min-w-0 md:max-w-md md:flex-1 lg:max-w-lg">
      <form
        onSubmit={c.addCollection}
        className="flex h-10 w-full items-center gap-2 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] p-1 pl-3.5"
      >
        <LuPlus size={16} className="shrink-0 text-[var(--theme-muted)]" />
        <input
          value={c.name}
          onChange={(e) => c.setName(e.target.value)}
          placeholder="New collection..."
          aria-label="New collection name"
          className="h-8 min-w-0 flex-1 bg-transparent text-xs text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)] outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-8 shrink-0 items-center rounded-[8px] border border-[var(--theme-gold)]/40 bg-[var(--theme-gold)]/15 px-3.5 text-xs font-medium text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-on-gold)]"
        >
          Add
        </button>
      </form>
      {c.nameError && <div className="mt-1.5 pl-3 text-[11px] text-[var(--theme-danger-text)]">{c.nameError}</div>}
    </div>
  );
}
