import { useLayoutEffect, useRef, type UIEvent } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Preserves scroll position per history entry on Back/Forward navigation and resets to top on new routes. */
export function useScrollRestore() {
  const { pathname, key } = useLocation();
  const navigationType = useNavigationType();
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPositions = useRef<Map<string, number>>(new Map());
  const activeKeyRef = useRef(key);
  const prevPathname = useRef(pathname);
  const isRestoringRef = useRef(false);

  useLayoutEffect(() => {
    activeKeyRef.current = key;
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    const el = scrollRef.current;
    if (!el) return;

    if (navigationType === "POP") {
      const savedTop = scrollPositions.current.get(key) ?? 0;
      if (savedTop <= 0) {
        el.scrollTop = 0;
        return;
      }

      isRestoringRef.current = true;
      const restore = () => {
        el.scrollTop = savedTop;
        const done = Math.abs(el.scrollTop - savedTop) <= 2;
        if (done) isRestoringRef.current = false;
        return done;
      };

      if (restore()) return;

      const raf = requestAnimationFrame(() => restore());
      const target = el.querySelector("main") ?? el;
      const observer = new ResizeObserver(() => {
        if (restore()) observer.disconnect();
      });
      observer.observe(target);
      const timer = window.setTimeout(() => {
        isRestoringRef.current = false;
        observer.disconnect();
      }, 800);

      return () => {
        isRestoringRef.current = false;
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.clearTimeout(timer);
      };
    }

    isRestoringRef.current = false;
    el.scrollTop = 0;
    scrollPositions.current.set(key, 0);
  }, [pathname, key, navigationType]);

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    if (isRestoringRef.current) return;
    scrollPositions.current.set(activeKeyRef.current, e.currentTarget.scrollTop);
  };

  return { scrollRef, onScroll };
}
