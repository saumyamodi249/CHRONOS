import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Bottom from "./Bottom";
import { useScrollRestore } from "../../hooks/stuck";

export default function Layout() {
  const { scrollRef, onScroll } = useScrollRestore();

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-ink)]">
      <Sidebar />
      <div
        ref={scrollRef}
        onScroll={onScroll}
        data-scroll-container
        className="flex min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-contain"
      >
        <Header />
        <main className="grow shrink-0 px-4 pt-4 md:px-10 md:pt-6 lg:px-14 lg:pt-14">
          <Outlet />
        </main>
        <Bottom />
      </div>
    </div>
  );
}
