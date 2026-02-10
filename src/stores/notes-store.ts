import { create } from "zustand";
import type { NotesMap } from "@/lib/types";

interface NotesState {
  notes: NotesMap;
  dirtySurahs: Record<number, true>;
  setSurahNote: (surahId: number, note: string) => void;
  setAyahNote: (surahId: number, ayahId: number, note: string) => void;
  getSurahNote: (surahId: number) => string;
  getAyahNote: (surahId: number, ayahId: number) => string;
  hasAyahNote: (surahId: number, ayahId: number) => boolean;
  hydrateNotes: (serverNotes: NotesMap) => void;
  clearNotes: () => void;
}

export const useNotesStore = create<NotesState>()((set, get) => ({
  notes: {},
  dirtySurahs: {},

  setSurahNote: (surahId, note) =>
    set((state) => ({
      dirtySurahs: { ...state.dirtySurahs, [surahId]: true },
      notes: {
        ...state.notes,
        [surahId]: {
          ...state.notes[surahId],
          surahNote: note,
          ayahNotes: state.notes[surahId]?.ayahNotes ?? {},
          lastModified: Date.now(),
        },
      },
    })),

  setAyahNote: (surahId, ayahId, note) =>
    set((state) => ({
      dirtySurahs: { ...state.dirtySurahs, [surahId]: true },
      notes: {
        ...state.notes,
        [surahId]: {
          ...state.notes[surahId],
          surahNote: state.notes[surahId]?.surahNote ?? "",
          ayahNotes: {
            ...state.notes[surahId]?.ayahNotes,
            [ayahId]: note,
          },
          lastModified: Date.now(),
        },
      },
    })),

  getSurahNote: (surahId) => get().notes[surahId]?.surahNote ?? "",

  getAyahNote: (surahId, ayahId) =>
    get().notes[surahId]?.ayahNotes[ayahId] ?? "",

  hasAyahNote: (surahId, ayahId) => {
    const note = get().notes[surahId]?.ayahNotes[ayahId];
    return !!note && note.trim().length > 0;
  },

  hydrateNotes: (serverNotes) =>
    set((state) => {
      const filtered = { ...serverNotes };
      for (const key of Object.keys(filtered)) {
        if (state.dirtySurahs[Number(key)]) {
          delete filtered[Number(key)];
        }
      }
      return { notes: { ...state.notes, ...filtered } };
    }),

  clearNotes: () => set({ notes: {}, dirtySurahs: {} }),
}));
