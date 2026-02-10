import { create } from "zustand";

interface UIState {
  activeSurahId: number | null;
  selectedAyah: number | null;
  isPanelOpen: boolean;
  setSurah: (surahId: number) => void;
  selectAyah: (ayahId: number) => void;
  clearSelection: () => void;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
}

export const useUIStore = create<UIState>()((set, get) => ({
  activeSurahId: null,
  selectedAyah: null,
  isPanelOpen: false,

  setSurah: (surahId) => {
    if (get().activeSurahId !== surahId) {
      set({ activeSurahId: surahId, selectedAyah: null, isPanelOpen: false });
    }
  },

  selectAyah: (ayahId) => set({ selectedAyah: ayahId, isPanelOpen: true }),

  clearSelection: () => set({ selectedAyah: null }),

  openPanel: () => set({ isPanelOpen: true }),

  closePanel: () => set({ isPanelOpen: false, selectedAyah: null }),

  togglePanel: () =>
    set((state) => ({
      isPanelOpen: !state.isPanelOpen,
      selectedAyah: state.isPanelOpen ? null : state.selectedAyah,
    })),
}));
