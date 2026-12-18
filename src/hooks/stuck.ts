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

  useLayoutEffect(() => {
    activeKeyRef.current = key;
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    const el = scrollRef.current;
    if (!el) return;

    if (navigationType === "POP") {
      const savedTop = scrollPositions.current.get(key) ?? 0;
      el.scrollTo({ top: savedTop });
      const raf = requestAnimationFrame(() => {
        if (Math.abs(el.scrollTop - savedTop) > 2) {
          el.scrollTo({ top: savedTop });
        }
      });
      return () => cancelAnimationFrame(raf);
    }

    el.scrollTo({ top: 0 });
    scrollPositions.current.set(key, 0);
  }, [pathname, key, navigationType]);

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    scrollPositions.current.set(activeKeyRef.current, e.currentTarget.scrollTop);
  };

  return { scrollRef, onScroll };
}
