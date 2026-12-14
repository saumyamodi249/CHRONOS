import { create } from "zustand";

interface UIState {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}
export const useUIStore = create<UIState>((set) => ({
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
}));
