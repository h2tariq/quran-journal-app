import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NotesMap } from "@/lib/types";

interface NotesState {
  notes: NotesMap;
  setSurahNote: (surahId: number, note: string) => void;
  setAyahNote: (surahId: number, ayahId: number, note: string) => void;
  getSurahNote: (surahId: number) => string;
  getAyahNote: (surahId: number, ayahId: number) => string;
  hasAyahNote: (surahId: number, ayahId: number) => boolean;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      notes: {},

      setSurahNote: (surahId, note) =>
        set((state) => ({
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
    }),
    {
      name: "quran-journal-notes",
    }
  )
);
