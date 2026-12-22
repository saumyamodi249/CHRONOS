import type { TabsProps } from "../../types/common";

export default function Tabs({
  active,
  onClick,
  children,
  className = "px-3.5 py-1.5 text-xs md:px-4 md:py-2",
}: TabsProps) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 select-none caret-transparent whitespace-nowrap rounded-[10px] border font-medium transition ${className} ${active ? "border-gold bg-gold/15 text-gold-soft" : "border-[var(--theme-border)] text-muted hover:border-gold/50 hover:text-ink"
        }`}
    >
      {children}
    </button>
  );
}
