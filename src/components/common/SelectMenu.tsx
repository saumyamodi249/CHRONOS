import { useCallback, useEffect, useRef, useState } from "react";
import { LuCheck, LuChevronDown } from "react-icons/lu";
import type { SelectMenuProps } from "../../types/common";

const MENU_HEIGHT = 272;

export default function SelectMenu({
  value,
  onChange,
  options,
  ariaLabel,
  className = "",
  direction = "down",
  icon,
}: SelectMenuProps) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(direction === "up");
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  const checkDirection = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    const menuHeight = (listRef.current?.offsetHeight ?? MENU_HEIGHT) + 12;

    setOpenUp((prev) => {
      if (prev) {
        return spaceAbove < menuHeight && spaceBelow > spaceAbove ? false : true;
      }
      return spaceBelow < menuHeight && spaceAbove > spaceBelow ? true : false;
    });
  }, []);

  const toggle = () => {
    if (!open && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const spaceAbove = rect.top;
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUp(
        direction === "up"
          ? spaceAbove >= MENU_HEIGHT || spaceAbove >= spaceBelow
          : spaceBelow < MENU_HEIGHT && spaceAbove > spaceBelow
      );
    }
    setOpen((o) => !o);
  };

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
    window.addEventListener("scroll", checkDirection, true);
    window.addEventListener("resize", checkDirection);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", checkDirection, true);
      window.removeEventListener("resize", checkDirection);
    };
  }, [open, checkDirection]);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={toggle}
        className={`flex w-full items-center justify-between gap-2 text-left text-sm text-[var(--theme-ink)] outline-none ${className}`}
      >
        <div className="flex min-w-0 items-center gap-2 lg:gap-3">
          {icon}
          <div className="truncate">{current?.label}</div>
        </div>
        <LuChevronDown size={15} className={`shrink-0 text-[var(--theme-muted)] transition-transform ${open ? "rotate-180 text-[var(--theme-gold)]" : ""}`} />
      </button>
      {open && (
        <div
          ref={listRef}
          role="listbox"
          className={`absolute left-0 z-50 max-h-52 w-full overflow-y-auto rounded-[10px] border border-[var(--theme-border-strong)] bg-[var(--theme-surface-bg)] p-1 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:max-h-64 lg:p-1.5 ${
            openUp ? "bottom-full mb-2" : "top-full mt-2"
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
                className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2 py-1.5 text-left text-xs transition lg:px-3 lg:py-2 lg:text-sm ${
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
