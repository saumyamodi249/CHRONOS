import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { LuMenu, LuSearch } from "react-icons/lu";
import { useUIStore } from "../../store/useUIStore";
import { Logo } from "./Sidebar";

export default function Header() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    if (term) navigate(`/discover?q=${encodeURIComponent(term)}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[64px] items-center justify-between gap-3 border-b border-white/[0.07] bg-bg/90 px-4 backdrop-blur-xl md:h-[68px] md:px-10 lg:px-14">
      <div className="flex items-center gap-4">
        <button onClick={() => setMenuOpen(true)} className="text-[#b8b2a7] lg:hidden" aria-label="Open menu">
          <LuMenu size={22} />
        </button>
        <div className="lg:hidden"><Logo size="text-2xl" /></div>
        <div className="label hidden text-[#77736c] lg:block">An interactive journey through human history</div>
      </div>

      <form onSubmit={submit} className="relative max-w-[185px] flex-1 md:max-w-[280px] lg:max-w-[340px]" role="search">
        <LuSearch size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77736c]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search all of history"
          aria-label="Search all of history"
          className="h-10 w-full rounded-[10px] border border-white/10 bg-white/[0.035] pl-9 pr-3 text-xs text-ink outline-none transition placeholder:text-faint focus:border-gold/50"
        />
      </form>
    </header>
  );
}
