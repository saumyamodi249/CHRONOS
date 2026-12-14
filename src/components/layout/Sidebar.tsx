import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCompass, LuClock3, LuGlobe, LuLibrary, LuBookOpen, LuColumns2, LuBookmark, LuTelescope, LuX } from "react-icons/lu";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../lib/db";
import { useUIStore } from "../../store/useUIStore";

const nav = [
  { to: "/", label: "The Journey", icon: LuCompass, end: true },
  { to: "/discover", label: "Discover", icon: LuTelescope },
  { to: "/timeline", label: "Timeline", icon: LuClock3 },
  { to: "/world", label: "World Through Time", icon: LuGlobe },
  { to: "/archive", label: "Archive", icon: LuLibrary },
  { to: "/stories", label: "Stories", icon: LuBookOpen },
  { to: "/then-and-now", label: "Then & Now", icon: LuColumns2 },
];

export function Logo({ size = "text-3xl" }: { size?: string }) {
  return (
    <Link to="/" className={`font-serif ${size} font-semibold tracking-[0.14em] text-ink`}>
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
      active ? "bg-gold/10 text-gold-soft" : "text-[#8b8983] hover:bg-white/[0.04] hover:text-ink"
    }`;
  };

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/70 lg:hidden" />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[236px] flex-col border-r border-white/[0.07] bg-[#0b0c0f] px-5 py-7 transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Logo />
          <button onClick={() => setMenuOpen(false)} className="text-muted lg:hidden" aria-label="Close menu">
            <LuX size={20} />
          </button>
        </div>

        <nav className="space-y-1" onClick={() => setMenuOpen(false)}>
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass(to)}>
              <Icon size={17} strokeWidth={1.6} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="gold-line my-6 opacity-40" />

        <NavLink to="/collections" onClick={() => setMenuOpen(false)} className={linkClass("/collections")}>
          <LuBookmark size={17} strokeWidth={1.6} />
          My Collection
          {count > 0 && <span className="ml-auto rounded-full bg-gold/20 px-2 py-0.5 text-[10px] text-gold-soft">{count}</span>}
        </NavLink>

        <div className="mt-auto">
          <p className="font-serif text-xl leading-snug text-ink">Travel beyond the present.</p>
          <p className="mt-2 text-[11px] leading-5 text-faint">An interactive journey through human history.</p>
        </div>
      </aside>
    </>
  );
}
