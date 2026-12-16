import { useEffect, useRef, useState } from "react";
import { LuCheck, LuChevronDown } from "react-icons/lu";

export default function SelectMenu({
  value,
  onChange,
  options,
  ariaLabel,
  className = "",
  direction = "down",
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  ariaLabel: string;
  className?: string;
  direction?: "up" | "down";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between gap-2 text-left text-sm text-[var(--theme-ink)] outline-none ${className}`}
      >
        <div className="truncate">{current?.label}</div>
        <LuChevronDown size={15} className={`shrink-0 text-[var(--theme-muted)] transition-transform ${open ? "rotate-180 text-[var(--theme-gold)]" : ""}`} />
      </button>
      {open && (
        <div
          role="listbox"
          className={`absolute left-0 z-50 max-h-64 w-full min-w-[190px] overflow-y-auto rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-surface-bg)] p-1.5 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {options.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => { onChange(o.value); setOpen(false); }}
                className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-left text-sm transition ${
                  active ? "bg-[var(--theme-gold)]/15 font-medium text-[var(--theme-gold-soft)]" : "text-[var(--theme-ink)]/85 hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-ink)]"
                }`}
              >
                <div className="truncate">{o.label}</div>
                {active && <LuCheck size={14} className="shrink-0 text-[var(--theme-gold)]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
