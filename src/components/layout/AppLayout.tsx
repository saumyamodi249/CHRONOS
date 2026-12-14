import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar, { Logo } from "./Sidebar";
import Header from "./Header";

export default function AppLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Sidebar />
      <div className="min-h-screen lg:ml-[236px]">
        <Header />
        <main className="mx-auto max-w-[1400px] px-6 md:px-12 xl:px-16"><Outlet /></main>
        <footer className="mt-24 border-t border-white/[0.07] px-6 py-8 md:px-12 xl:px-16">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-start justify-between gap-6">
            <Logo size="text-2xl" />
            <p className="max-w-xl text-[11px] leading-5 text-faint">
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
