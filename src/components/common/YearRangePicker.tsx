import { LuCalendar, LuX } from "react-icons/lu";

interface YearRangePickerProps {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
}

export default function YearRangePicker({ from, to, onChange }: YearRangePickerProps) {
  const hasValue = Boolean(from || to);

  return (
    <div className="flex h-10 items-center gap-1.5 px-3 md:w-[210px]">
      <LuCalendar size={14} className="shrink-0 text-gold" />
      <input
        value={from}
        onChange={(e) => onChange(e.target.value, to)}
        inputMode="numeric"
        placeholder="From"
        aria-label="From year"
        className="w-full min-w-0 bg-transparent text-center text-sm text-ink outline-none placeholder:text-faint focus-visible:outline-none"
      />
      <span className="text-xs text-faint">–</span>
      <input
        value={to}
        onChange={(e) => onChange(from, e.target.value)}
        inputMode="numeric"
        placeholder="To"
        aria-label="To year"
        className="w-full min-w-0 bg-transparent text-center text-sm text-ink outline-none placeholder:text-faint focus-visible:outline-none"
      />
      {hasValue && (
        <button
          type="button"
          onClick={() => onChange("", "")}
          aria-label="Clear year range"
          className="shrink-0 rounded p-0.5 text-faint transition hover:text-ink"
        >
          <LuX size={13} />
        </button>
      )}
    </div>
  );
}
