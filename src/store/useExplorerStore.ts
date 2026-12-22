import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { GeoPlace } from "../services/api/nominatim";
import type { ArchiveSource } from "../types/archive";
import type { DiscoverTab } from "../types/discover";
import type { CollectionsTab } from "../types/collections";
import type { CollectionsFilter, CollectionsSort } from "../types/collectionsSaved";
import type { MapMode, WorldCenter } from "../types/world-through-time";

interface ExplorerState {
  place: string;
  discoverQ: string;
  periodId: string;
  topicId: string;
  discoverTab: DiscoverTab;
  archiveSource: ArchiveSource;
  archiveQ: string;
  archiveFrom: string;
  archiveTo: string;
  archivePage: number;
  timelineRegion: string;
  timelineSubject: string;
  timelineEra: string;
  timelineRange: [number, number] | null;
  timelineSelectedId: string | null;
  collectionsTab: CollectionsTab;
  collectionsFilter: CollectionsFilter;
  collectionsSort: CollectionsSort;
  worldQuery: string;
  worldChoices: GeoPlace[];
  worldSelectedPlaceId?: number;
  worldCenter: WorldCenter;
  worldMapMode: MapMode;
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
      archiveSource: "all",
      archiveQ: "Taj Mahal",
      archiveFrom: "",
      archiveTo: "",
      archivePage: 1,
      timelineRegion: "",
      timelineSubject: "",
      timelineEra: "whole",
      timelineRange: null,
      timelineSelectedId: "jama",
      collectionsTab: "saved",
      collectionsFilter: "all",
      collectionsSort: "recent",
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
