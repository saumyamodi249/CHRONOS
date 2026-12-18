import { createContext, createElement, useContext, useState, type ReactNode } from "react";
import { EMPIRE_ERAS, EMPIRES } from "../data/empires";
import type { EmpireEra } from "../types/empire-and-kingdom";

/** Manages Empires & Kingdoms era filter state and filtered list. */
function useEmpires() {
  const [era, setEra] = useState<EmpireEra>("all");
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
