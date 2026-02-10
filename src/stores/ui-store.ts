import { create } from "zustand";

interface UIState {
  selectedAyah: number | null;
  isPanelOpen: boolean;
  selectAyah: (ayahId: number) => void;
  clearSelection: () => void;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  selectedAyah: null,
  isPanelOpen: false,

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
