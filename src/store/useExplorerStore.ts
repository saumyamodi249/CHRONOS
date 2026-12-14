import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ExplorerState {
  place: string;
  periodId: string;
  topicId: string;
  set: (patch: Partial<Pick<ExplorerState, "place" | "periodId" | "topicId">>) => void;
}

/** Preferences live in localStorage (per the data architecture plan). */
export const useExplorerStore = create<ExplorerState>()(
  persist(
    (set) => ({
      place: "",
      periodId: "",
      topicId: "",
      set: (patch) => set(patch),
    }),
    { name: "chronos-explorer" }
  )
);
