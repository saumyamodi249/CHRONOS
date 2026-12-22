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
      className={`shrink-0 select-none caret-transparent whitespace-nowrap rounded-[10px] border font-medium transition ${className} ${active ? "border-[var(--theme-gold)] bg-[var(--theme-gold)]/15 text-[var(--theme-gold-soft)]" : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-gold)]/50 hover:text-[var(--theme-ink)]"
        }`}
    >
      {children}
    </button>
  );
}
