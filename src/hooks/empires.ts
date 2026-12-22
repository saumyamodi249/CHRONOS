import { createContext, createElement, useContext, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EMPIRE_ERAS, EMPIRES } from "../data/empires";
import type { EmpireEra } from "../types/empire-and-kingdom";

const EMPIRE_SLUG_BY_ERA: Record<EmpireEra, string> = {
  all: "",
  Ancient: "ancient",
  Medieval: "medieval",
  "Early Modern": "early-modern",
};

const ERA_BY_EMPIRE_SLUG: Record<string, EmpireEra> = {
  ancient: "Ancient",
  medieval: "Medieval",
  "early-modern": "Early Modern",
};

/** Manages Empires & Kingdoms era filter state, URL sync, and filtered list. */
function useEmpires() {
  const { era: eraParam } = useParams<{ era?: string }>();
  const navigate = useNavigate();
  const era: EmpireEra = eraParam
    ? (ERA_BY_EMPIRE_SLUG[eraParam.toLowerCase()] ?? "all")
    : "all";

  const setEra = (next: EmpireEra) => {
    const slug = EMPIRE_SLUG_BY_ERA[next];
    navigate(slug ? `/empires-and-kingdoms/${slug}` : "/empires-and-kingdoms");
  };

  const shown = era === "all" ? EMPIRES : EMPIRES.filter((e) => e.era === era);

  return { eras: EMPIRE_ERAS, era, setEra, shown };
}

type EmpiresContextValue = ReturnType<typeof useEmpires>;
const EmpiresContext = createContext<EmpiresContextValue | null>(null);

/** Provides shared Empires state to child components without prop drilling. */
export function EmpiresProvider({ children }: { children: ReactNode }) {
  const value = useEmpires();
  return createElement(EmpiresContext.Provider, { value }, children);
}

/** Reads shared Empires state inside EmpiresProvider. */
export function useEmpiresContext() {
  const ctx = useContext(EmpiresContext);
  if (!ctx) throw new Error("useEmpiresContext must be used inside EmpiresProvider");
  return ctx;
}
