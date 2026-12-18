import { createContext, createElement, useContext, useState, type FormEvent, type ReactNode } from "react";
import { ARCHIVE_SOURCES } from "../data/archive";
import { useCommonsSearch, useEuropeanaSearch, useLocSearch, useMetSearch } from "../services/queries";
import { useExplorerStore } from "../store/useExplorerStore";
import type { ArchiveSource } from "../types/archive";

const PER_PAGE = 24;

/** Manages Archive source tabs, search/year-range inputs, pagination, and active query. */
function useArchive() {
  const { archiveSource: source, archiveQ: q, archiveFrom, archiveTo, archivePage: page, set } = useExplorerStore();
  const [input, setInput] = useState(q);
  const [fromIn, setFromIn] = useState(archiveFrom);
  const [toIn, setToIn] = useState(archiveTo);

  const from = archiveFrom && !Number.isNaN(Number(archiveFrom)) ? Number(archiveFrom) : undefined;
  const to = archiveTo && !Number.isNaN(Number(archiveTo)) ? Number(archiveTo) : undefined;

  const common = { q, page, from, to, perPage: PER_PAGE };
  const loc = useLocSearch({ ...common, enabled: source === "loc" });
  const met = useMetSearch({ ...common, perPage: 20, enabled: source === "met" });
  const eu = useEuropeanaSearch({ ...common, enabled: source === "europeana" });
  const commons = useCommonsSearch(q, source === "commons", PER_PAGE, from, to, page);

  const active = { loc, met, europeana: eu, commons }[source];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    set({ archiveQ: input.trim(), archiveFrom: fromIn.trim(), archiveTo: toIn.trim(), archivePage: 1 });
  };

  const setSource = (archiveSource: ArchiveSource) => set({ archiveSource, archivePage: 1 });
  const setPage = (archivePage: number) => set({ archivePage });

  return {
    sources: ARCHIVE_SOURCES,
    source,
    setSource,
    input,
    setInput,
    fromIn,
    setFromIn,
    toIn,
    setToIn,
    page,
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
