import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GeoPlace } from "../services/api/nominatim";

export interface WorldCenter {
  lat: number;
  lon: number;
  name: string;
}

interface ExplorerState {
  place: string;
  periodId: string;
  topicId: string;
  worldQuery: string;
  worldChoices: GeoPlace[];
  worldSelectedPlaceId?: number;
  worldCenter: WorldCenter;
  worldMapMode: "satellite" | "map";
  set: (patch: Partial<Omit<ExplorerState, "set">>) => void;
}

/** Preferences live in localStorage (per the data architecture plan). */
export const useExplorerStore = create<ExplorerState>()(
  persist(
    (set) => ({
      place: "",
      periodId: "",
      topicId: "",
      worldQuery: "",
      worldChoices: [],
      worldSelectedPlaceId: undefined,
      worldCenter: { lat: 23.0225, lon: 72.5714, name: "Ahmedabad" },
      worldMapMode: "satellite",
      set: (patch) => set(patch),
    }),
    { name: "chronos-explorer" }
  )
);
