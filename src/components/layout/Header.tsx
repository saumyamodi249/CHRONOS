import { LuMenu } from "react-icons/lu";
import { useUIStore } from "../../store/useUIStore";
import { Logo } from "./Sidebar";

export default function Header() {
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);

  return (
    <header className="sticky top-0 z-30 flex h-[64px] items-center justify-between gap-3 border-b border-[var(--theme-border-subtle)] bg-[var(--theme-bg)]/90 px-4 backdrop-blur-xl md:h-[68px] md:px-10 lg:hidden">
      <div className="flex shrink-0 items-center gap-4">
        <button onClick={() => setMenuOpen(true)} className="text-[var(--theme-ink-soft)]" aria-label="Open menu">
          <LuMenu size={22} />
        </button>
        <Logo size="text-2xl" />
      </div>
    </header>
  );
}
