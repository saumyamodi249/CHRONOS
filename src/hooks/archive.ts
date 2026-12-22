import { createContext, createElement, useContext, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ARCHIVE_SOURCES } from "../data/archive";
import { EUROPEANA_KEY } from "../services/api/europeana";
import { useCommonsSearch, useEuropeanaSearch, useMetSearch } from "../services/queries";
import { useExplorerStore } from "../store/useExplorerStore";
import type { HistoricalItem } from "../types";
import type { ArchiveSource } from "../types/archive";

const PER_PAGE = 24;

const ARCHIVE_SLUG_BY_SOURCE: Record<ArchiveSource, string> = {
  all: "",
  commons: "wikimedia",
  met: "met",
  europeana: "europeana",
};

const SOURCE_BY_ARCHIVE_SLUG: Record<string, ArchiveSource> = {
  wikimedia: "commons",
  met: "met",
  europeana: "europeana",
};

function interleaveItems(...lists: HistoricalItem[][]): HistoricalItem[] {
  const seen = new Set<string>();
  const out: HistoricalItem[] = [];
  const max = lists.reduce((m, l) => Math.max(m, l.length), 0);
  for (let i = 0; i < max; i++) {
    for (const list of lists) {
      const item = list[i];
      if (item && !seen.has(item.id)) {
        seen.add(item.id);
        out.push(item);
      }
    }
  }
  return out;
}

/** Manages Archive source tabs, search/year-range inputs, pagination, and active query. */
function useArchive() {
  const { source: sourceParam } = useParams<{ source?: string }>();
  const navigate = useNavigate();
  const { archiveSource: rawSource, archiveQ: q, archiveFrom, archiveTo, archivePage: page, set } = useExplorerStore();
  const source: ArchiveSource =
    rawSource === "all" || rawSource === "commons" || rawSource === "met" || rawSource === "europeana"
      ? rawSource
      : "all";
  const [input, setInputState] = useState(q);
  const [fromIn, setFromInState] = useState(archiveFrom);
  const [toIn, setToInState] = useState(archiveTo);

  const setInput = (value: string) => {
    setInputState(value);
    if (!value.trim()) {
      setFromInState("");
      setToInState("");
      if (q || archiveFrom || archiveTo || page !== 1) {
        set({ archiveQ: "", archiveFrom: "", archiveTo: "", archivePage: 1 });
      }
    }
  };

  const setFromIn = (value: string) => {
    setFromInState(value);
    if (!value.trim() && archiveFrom) {
      set({ archiveFrom: "", archivePage: 1 });
    }
  };

  const setToIn = (value: string) => {
    setToInState(value);
    if (!value.trim() && archiveTo) {
      set({ archiveTo: "", archivePage: 1 });
    }
  };

  useEffect(() => {
    const resolved: ArchiveSource = sourceParam
      ? (SOURCE_BY_ARCHIVE_SLUG[sourceParam.toLowerCase()] ?? "all")
      : "all";
    if (resolved !== rawSource) {
      set({ archiveSource: resolved, archivePage: 1 });
    }
  }, [sourceParam, rawSource, set]);

  const from = archiveFrom && !Number.isNaN(Number(archiveFrom)) ? Number(archiveFrom) : undefined;
  const to = archiveTo && !Number.isNaN(Number(archiveTo)) ? Number(archiveTo) : undefined;

  const isAll = source === "all";
  const common = { q, page, from, to, perPage: PER_PAGE };
  const commons = useCommonsSearch(q, isAll || source === "commons", PER_PAGE, from, to, page);
  const met = useMetSearch({ ...common, perPage: PER_PAGE, enabled: isAll || source === "met" });
  const eu = useEuropeanaSearch({ ...common, enabled: isAll || source === "europeana" });

  const combinedItems = interleaveItems(
    commons.data?.items ?? [],
    met.data?.items ?? [],
    eu.data?.items ?? []
  ).slice(0, PER_PAGE);
  const combinedHasMore = Boolean(commons.data?.hasMore || met.data?.hasMore || eu.data?.hasMore);
  const combinedTotal =
    (commons.data?.total ?? 0) + (met.data?.total ?? 0) + (EUROPEANA_KEY ? (eu.data?.total ?? 0) : 0);

  const pagesFor = (totalCount: number | undefined, hasMoreFlag: boolean | undefined, size: number) => {
    if (totalCount !== undefined && totalCount > 0) return Math.max(page, Math.ceil(totalCount / size));
    return hasMoreFlag ? page + 1 : page;
  };

  const totalPages = isAll
    ? Math.max(
        pagesFor(commons.data?.total, commons.data?.hasMore, PER_PAGE),
        pagesFor(met.data?.total, met.data?.hasMore, PER_PAGE),
        EUROPEANA_KEY ? pagesFor(eu.data?.total, eu.data?.hasMore, PER_PAGE) : 1
      )
    : source === "met"
      ? pagesFor(met.data?.total, met.data?.hasMore, PER_PAGE)
      : source === "europeana"
        ? pagesFor(eu.data?.total, eu.data?.hasMore, PER_PAGE)
        : pagesFor(commons.data?.total, commons.data?.hasMore, PER_PAGE);

  const allActive = {
    isLoading:
      combinedItems.length === 0 &&
      (commons.isLoading || met.isLoading || (Boolean(EUROPEANA_KEY) && eu.isLoading)),
    error:
      combinedItems.length === 0
        ? (commons.error && met.error ? commons.error : null)
        : null,
    refetch: () => {
      void commons.refetch();
      void met.refetch();
      if (EUROPEANA_KEY) void eu.refetch();
    },
    data: {
      items: combinedItems,
      total: combinedTotal || combinedItems.length,
      hasMore: combinedHasMore,
    },
  };

  const active = { all: allActive, commons, met, europeana: eu }[source];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    set({ archiveQ: input.trim(), archiveFrom: fromIn.trim(), archiveTo: toIn.trim(), archivePage: 1 });
  };

  const setSource = (archiveSource: ArchiveSource) => {
    set({ archiveSource, archivePage: 1 });
    const slug = ARCHIVE_SLUG_BY_SOURCE[archiveSource];
    navigate(slug ? `/archive/${slug}` : "/archive");
  };
  const setPage = (archivePage: number) => {
    set({ archivePage });
    document.querySelector("[data-scroll-container]")?.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (page > 1 && !active.isLoading && (active.data?.items.length ?? 0) === 0) {
      set({ archivePage: Math.max(1, Math.min(page - 1, totalPages)) });
    }
  }, [page, active.isLoading, active.data?.items.length, totalPages, set]);

  return {
    sources: ARCHIVE_SOURCES,
    source,
    setSource,
    q,
    input,
    setInput,
    fromIn,
    setFromIn,
    toIn,
    setToIn,
    page,
    totalPages,
    setPage,
    active,
    submit,
  };
}

type ArchiveContextValue = ReturnType<typeof useArchive>;
const ArchiveContext = createContext<ArchiveContextValue | null>(null);

/** Provides shared Archive state to child components without prop drilling. */
export function ArchiveProvider({ children }: { children: ReactNode }) {
  const value = useArchive();
  return createElement(ArchiveContext.Provider, { value }, children);
}

/** Reads shared Archive state inside ArchiveProvider. */
export function useArchiveContext() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error("useArchiveContext must be used inside ArchiveProvider");
  return ctx;
}
