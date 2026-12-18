import { LuSearch } from "react-icons/lu";
import Tabs from "../../components/common/Tabs";
import { useArchiveContext } from "../../hooks/archive";

const yearInput =
  "h-12 rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] px-4 text-sm outline-none focus:border-[var(--theme-gold)]/60 lg:w-44";

export default function ArchiveFilter() {
  const { sources, source, setSource, input, setInput, fromIn, setFromIn, toIn, setToIn, submit } =
    useArchiveContext();

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {sources.map((s) => (
          <Tabs key={s.id} active={source === s.id} onClick={() => setSource(s.id)}>
            {s.label}
          </Tabs>
        ))}
      </div>
      <form onSubmit={submit} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:flex">
        <div className="relative md:col-span-2 lg:flex-1">
          <LuSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-faint)]" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search the archive, e.g. Taj Mahal"
            aria-label="Search the archive"
            className="h-12 w-full rounded-[10px] border border-[var(--theme-border)] bg-[var(--theme-input-fill)] pl-11 pr-4 text-sm outline-none focus:border-[var(--theme-gold)]/60"
          />
        </div>
        <input
          value={fromIn}
          onChange={(e) => setFromIn(e.target.value)}
          inputMode="numeric"
          placeholder="From year, e.g. 1901"
          aria-label="From year"
          className={yearInput}
        />
        <input
          value={toIn}
          onChange={(e) => setToIn(e.target.value)}
          inputMode="numeric"
          placeholder="To year, e.g. 2001"
          aria-label="To year"
          className={yearInput}
        />
        <button className="h-12 rounded-[10px] bg-[var(--theme-gold)] px-8 text-xs font-semibold text-[var(--theme-on-gold)] hover:bg-[var(--theme-gold-soft)] md:col-span-2 lg:w-auto">
          Search
        </button>
      </form>
    </>
  );
}
