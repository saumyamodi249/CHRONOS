import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCompass, LuClock3, LuGlobe, LuLibrary, LuBookOpen, LuBookmark, LuTelescope, LuX } from "react-icons/lu";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../lib/db";
import { useUIStore } from "../../store/useUIStore";

const nav = [
  { to: "/journey", label: "The Journey", icon: LuCompass },
  { to: "/discover", label: "Discover", icon: LuTelescope },
  { to: "/timeline", label: "Timeline", icon: LuClock3 },
  { to: "/world-through-time", label: "World Through Time", icon: LuGlobe },
  { to: "/archive", label: "Archive", icon: LuLibrary },
  { to: "/stories", label: "Stories", icon: LuBookOpen },
];

export function Logo({ size = "text-3xl" }: { size?: string }) {
  return (
    <Link to="/journey" className={`font-serif ${size} font-semibold tracking-[0.14em] text-[var(--theme-ink)]`}>
      CHRONOS
    </Link>
  );
}

export default function Sidebar() {
  const { pathname } = useLocation();
  const { menuOpen, setMenuOpen } = useUIStore();
  const count = useLiveQuery(() => db.saved.count(), [], 0);
  const [lastSection, setLastSection] = useState(() => sessionStorage.getItem("chronos-nav") || "/");

  useEffect(() => {
    const match = [...nav.map((n) => n.to), "/collections"].find((to) =>
      to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`)
    );
    if (match) {
      setLastSection(match);
      sessionStorage.setItem("chronos-nav", match);
    }
  }, [pathname]);

  const fallbackSection =
    pathname.startsWith("/artifact") ? (lastSection || "/archive")
      : pathname.startsWith("/article") ? (lastSection || "/discover")
        : undefined;

  const linkClass = (to: string) => ({ isActive }: { isActive: boolean }) => {
    const active = isActive || (fallbackSection !== undefined && fallbackSection === to);
    return `flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] transition ${
      active ? "bg-[var(--theme-gold)]/10 font-medium text-[var(--theme-gold-soft)]" : "font-normal text-[var(--theme-muted)] hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-ink)]"
    }`;
  };

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 touch-none overscroll-contain bg-[var(--theme-bar-bg)] lg:hidden" />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-full min-[480px]:w-[340px] md:w-[360px] flex-col overflow-y-auto overflow-x-hidden overscroll-contain border-r border-[var(--theme-border-subtle)] bg-[var(--theme-bg)] px-5 py-7 transition-transform duration-300 lg:static lg:inset-auto lg:h-full lg:w-[236px] lg:shrink-0 lg:translate-x-0 lg:transition-none ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Logo />
          <button onClick={() => setMenuOpen(false)} className="text-[var(--theme-muted)] lg:hidden" aria-label="Close menu">
            <LuX size={20} />
          </button>
        </div>

        <nav className="space-y-1" onClick={() => setMenuOpen(false)}>
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClass(to)}>
              <Icon size={17} strokeWidth={1.6} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="gold-line my-6 opacity-40" />

        <NavLink to="/collections" onClick={() => setMenuOpen(false)} className={linkClass("/collections")}>
          <LuBookmark size={17} strokeWidth={1.6} />
          My Collection
          {count > 0 && <div className="ml-auto rounded-full bg-[var(--theme-gold)]/20 px-2 py-0.5 text-[10px] font-medium text-[var(--theme-gold-soft)]">{count}</div>}
        </NavLink>

        <div className="mt-auto min-w-0 pt-6 text-center lg:-mx-3">
          <p className="break-words [overflow-wrap:anywhere] font-serif text-[22px] leading-snug text-[var(--theme-ink)] min-[480px]:text-[27px] md:text-[28px] lg:text-[32px]">Travel beyond the present.</p>
        </div>
      </aside>
    </>
  );
}
