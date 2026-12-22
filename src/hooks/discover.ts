import { createContext, createElement, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getPeriod, getTopic } from "../data/discover";
import { useEuropeanaSearch, useLocSearch, useMetSearch, useWikiSearch } from "../services/queries";
import { useExplorerStore } from "../store/useExplorerStore";
import type { DiscoverTab } from "../types/discover";

const DISCOVER_SLUG_BY_TAB: Record<DiscoverTab, string> = {
  all: "",
  articles: "article",
  photos: "photograph",
  art: "art",
  europe: "european",
};

const TAB_BY_DISCOVER_SLUG: Record<string, DiscoverTab> = {
  article: "articles",
  photograph: "photos",
  art: "art",
  european: "europe",
};

/** Manages Discover page filters, URL/store sync, active tab, and source queries. */
function useDiscover() {
  const { tab: tabParam } = useParams<{ tab?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const stored = useExplorerStore();
  const hasUrlParams = ["place", "period", "topic", "q"].some((k) => params.has(k));
  const placeP = hasUrlParams ? (params.get("place") ?? "") : stored.place;
  const periodP = hasUrlParams ? (params.get("period") ?? "") : stored.periodId;
  const topicP = hasUrlParams ? (params.get("topic") ?? "") : stored.topicId;
  const qP = hasUrlParams ? (params.get("q") ?? "") : stored.discoverQ;

  const [place, setPlace] = useState(placeP);
  const [free, setFree] = useState(qP);
  const [prevSync, setPrevSync] = useState({ placeP, qP });
  if (prevSync.placeP !== placeP || prevSync.qP !== qP) {
    setPrevSync({ placeP, qP });
    setPlace(placeP);
    setFree(qP);
  }

  const restoredRef = useRef(false);
  const prevSearchRef = useRef(params.toString());
  useEffect(() => {
    const currentSearch = params.toString();
    if (!restoredRef.current) {
      restoredRef.current = true;
      if (!hasUrlParams && (stored.place || stored.discoverQ || stored.periodId || stored.topicId)) {
        const next = new URLSearchParams();
        if (stored.place) next.set("place", stored.place);
        if (stored.discoverQ) next.set("q", stored.discoverQ);
        if (stored.periodId) next.set("period", stored.periodId);
        if (stored.topicId) next.set("topic", stored.topicId);
        prevSearchRef.current = next.toString();
        setParams(next, { replace: true });
        return;
      }
    }

    if (prevSearchRef.current !== currentSearch) {
      prevSearchRef.current = currentSearch;
      stored.set({
        place: params.get("place") ?? "",
        discoverQ: params.get("q") ?? "",
        periodId: params.get("period") ?? "",
        topicId: params.get("topic") ?? "",
      });
    }
  }, [hasUrlParams, params, setParams, stored]);

  const period = getPeriod(periodP);
  const topic = getTopic(topicP);
  const base = [qP, placeP, topic?.keywords].filter(Boolean).join(" ").trim();
  const wikiQ = [base, period?.label].filter(Boolean).join(" ");
  const hasQuery = Boolean(placeP.trim() || qP.trim()) && base.length > 1;

  const wiki = useWikiSearch(hasQuery ? wikiQ : "", 12);
  const loc = useLocSearch({ q: hasQuery ? base : "", from: period?.from, to: period?.to, perPage: 12 });
  const met = useMetSearch({ q: hasQuery ? base : "", from: period?.from, to: period?.to, perPage: 12 });
  const eu = useEuropeanaSearch({ q: hasQuery ? base : "", from: period?.from, to: period?.to, perPage: 12 });

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    update({ place: place.trim(), q: free.trim() });
  };

  const handlePlaceChange = (value: string) => {
    setPlace(value);
    if (!value.trim() && !free.trim() && (placeP || qP)) {
      update({ place: "", q: "" });
    }
  };

  const handleFreeChange = (value: string) => {
    setFree(value);
    if (!place.trim() && !value.trim() && (placeP || qP)) {
      update({ place: "", q: "" });
    }
  };

  const tab = stored.discoverTab;
  useEffect(() => {
    const resolvedTab: DiscoverTab = tabParam
      ? (TAB_BY_DISCOVER_SLUG[tabParam.toLowerCase()] ?? "all")
      : "all";
    if (resolvedTab !== tab) {
      stored.set({ discoverTab: resolvedTab });
    }
  }, [tabParam, tab, stored]);

  const setTab = (discoverTab: DiscoverTab) => {
    stored.set({ discoverTab });
    const slug = DISCOVER_SLUG_BY_TAB[discoverTab];
    navigate({
      pathname: slug ? `/discover/${slug}` : "/discover",
      search: location.search,
    });
  };
  const show = (t: DiscoverTab) => tab === "all" || tab === t;

  return {
    place,
    setPlace: handlePlaceChange,
    free,
    setFree: handleFreeChange,
    periodId: periodP,
    topicId: topicP,
    period,
    base,
    hasQuery,
    tab,
    setTab,
    show,
    update,
    submit,
    wiki,
    loc,
    met,
    eu,
  };
}

type DiscoverContextValue = ReturnType<typeof useDiscover>;
const DiscoverContext = createContext<DiscoverContextValue | null>(null);

/** Provides shared Discover state to child components without prop drilling. */
export function DiscoverProvider({ children }: { children: ReactNode }) {
  const value = useDiscover();
  return createElement(DiscoverContext.Provider, { value }, children);
}

/** Reads shared Discover state inside DiscoverProvider. */
export function useDiscoverContext() {
  const ctx = useContext(DiscoverContext);
  if (!ctx) throw new Error("useDiscoverContext must be used inside DiscoverProvider");
  return ctx;
}
