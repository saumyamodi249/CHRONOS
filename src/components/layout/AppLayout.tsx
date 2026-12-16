import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar, { Logo } from "./Sidebar";
import Header from "./Header";

export default function AppLayout() {
  const { pathname } = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-ink)]">
      <Sidebar />
      <div ref={scrollRef} className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
        <Header />
        <main className="grow shrink-0 px-4 pt-4 md:px-10 md:pt-6 lg:px-14 lg:pt-14"><Outlet /></main>
        <footer className="mt-20 shrink-0 border-t border-[var(--theme-border-subtle)] px-4 py-8 md:mt-24 md:px-10 lg:px-14">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <Logo size="text-2xl" />
            <p className="max-w-xl text-xs leading-5 text-[var(--theme-faint)]">
              CHRONOS combines Wikipedia and Wikimedia Commons, the Library of Congress, The Metropolitan Museum of Art and Europeana. Every item shows its source and
              licence. Dates are the dates each source gives: an object's creation date is not the date of a historical event, and
              search results are not guaranteed to belong to the place or century you chose.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
