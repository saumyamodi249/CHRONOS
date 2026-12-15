import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { GeoPlace } from "../services/api/nominatim";
import type { HistoricalItem } from "../types";

export interface WorldCenter {
  lat: number;
  lon: number;
  name: string;
}

interface ExplorerState {
  place: string;
  discoverQ: string;
  periodId: string;
  topicId: string;
  discoverTab: "all" | "articles" | "photos" | "art" | "europe";
  archiveSource: "loc" | "met" | "europeana" | "commons";
  archiveQ: string;
  archiveFrom: string;
  archiveTo: string;
  archivePage: number;
  thenNowPlace: string;
  thenNowThen?: HistoricalItem;
  thenNowNow?: HistoricalItem;
  timelineRegion: string;
  timelineSubject: string;
  timelineSelectedId: string | null;
  collectionsTab: "saved" | "timeline";
  collectionsFilter: number | "all";
  worldQuery: string;
  worldChoices: GeoPlace[];
  worldSelectedPlaceId?: number;
  worldCenter: WorldCenter;
  worldMapMode: "satellite" | "map";
  set: (patch: Partial<Omit<ExplorerState, "set">>) => void;
}

/** Session-scoped explorer state: persists across routes & refreshes, clears when tab/browser closes. */
export const useExplorerStore = create<ExplorerState>()(
  persist(
    (set) => ({
      place: "",
      discoverQ: "",
      periodId: "",
      topicId: "",
      discoverTab: "all",
      archiveSource: "loc",
      archiveQ: "Taj Mahal",
      archiveFrom: "",
      archiveTo: "",
      archivePage: 1,
      thenNowPlace: "Ahmedabad",
      thenNowThen: undefined,
      thenNowNow: undefined,
      timelineRegion: "",
      timelineSubject: "",
      timelineSelectedId: "jama",
      collectionsTab: "saved",
      collectionsFilter: "all",
      worldQuery: "",
      worldChoices: [],
      worldSelectedPlaceId: undefined,
      worldCenter: { lat: 23.0225, lon: 72.5714, name: "Ahmedabad" },
      worldMapMode: "satellite",
      set: (patch) => set(patch),
    }),
    {
      name: "chronos-explorer",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
