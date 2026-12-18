import { Link } from "react-router-dom";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import EmptyState from "../../components/common/EmptyState";
import { formatYear } from "../../utils/year";
import { useCollections } from "../../hooks/collections";

export default function CollectionsTimeline() {
  const { timeline, evTitle, setEvTitle, evYear, setEvYear, evNote, setEvNote, addEvent, removeEvent } = useCollections();

  return (
    <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
      <div className="min-w-0">
        {timeline.length === 0 ? (
          <EmptyState
            title="Your timeline is empty"
            hint="Save dated items, or add your own events with the form. Undated articles are left out because they have no single year."
          />
        ) : (
          <ol className="relative border-l border-[var(--theme-gold)]/30 pl-8">
            {timeline.map((t) => (
              <li key={t.key} className="relative pb-9">
                <div className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-[var(--theme-gold)]" />
                <p className="font-serif text-3xl font-medium text-[var(--theme-gold)]/90">{formatYear(t.year)}</p>
                <div className="flex min-w-0 items-start gap-3">
                  {t.to ? (
                    <Link
                      to={t.to}
                      className="min-w-0 flex-1 break-words [overflow-wrap:anywhere] font-serif text-2xl font-medium text-[var(--theme-ink)] hover:text-[var(--theme-gold-soft)]"
                    >
                      {t.title}
                    </Link>
                  ) : (
                    <p className="min-w-0 flex-1 break-words [overflow-wrap:anywhere] font-serif text-2xl font-medium text-[var(--theme-ink)]">
                      {t.title}
                    </p>
                  )}
                  {t.mine && t.id !== undefined && (
                    <button
                      aria-label="Delete event"
                      onClick={() => void removeEvent(t.id!)}
                      className="mt-1.5 shrink-0 text-[var(--theme-faint)] hover:text-[var(--theme-danger-text)]"
                    >
                      <LuTrash2 size={14} />
                    </button>
                  )}
                </div>
                {t.note && <p className="mt-1 break-words [overflow-wrap:anywhere] text-xs text-[var(--theme-muted)]">{t.note}</p>}
              </li>
            ))}
          </ol>
        )}
      </div>

      <form onSubmit={addEvent} className="h-fit space-y-3 rounded-lg border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] p-5">
        <p className="font-serif text-2xl font-medium">Add your own event</p>
        <input
          value={evTitle}
          onChange={(e) => setEvTitle(e.target.value)}
          placeholder="What happened?"
          aria-label="Event title"
          className="h-11 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3 text-sm outline-none focus:border-[var(--theme-gold)]/60"
        />
        <input
          value={evYear}
          onChange={(e) => setEvYear(e.target.value)}
          placeholder="Year (negative for BCE)"
          inputMode="numeric"
          aria-label="Year"
          className="h-11 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3 text-sm outline-none focus:border-[var(--theme-gold)]/60"
        />
        <textarea
          value={evNote}
          onChange={(e) => setEvNote(e.target.value)}
          placeholder="Note or source (optional)"
          aria-label="Note"
          rows={3}
          className="w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-3 py-2 text-sm outline-none focus:border-[var(--theme-gold)]/60"
        />
        <button className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--theme-gold)] py-3 text-xs font-semibold text-[var(--theme-on-gold)] hover:bg-[var(--theme-gold-soft)]">
          <LuPlus size={14} /> Add to timeline
        </button>
      </form>
    </div>
  );
}
