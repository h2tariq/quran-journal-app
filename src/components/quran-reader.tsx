"use client";

import { useEffect } from "react";
import { StickyNote } from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { useNotesStore } from "@/stores/notes-store";
import { createClient } from "@/lib/supabase/client";
import { getNotesForSurah } from "@/app/actions/notes";
import AyahBlock from "./ayah-block";
import NotesPanel from "./notes-panel";
import type { SurahFull } from "@/lib/types";

interface QuranReaderProps {
  surah: SurahFull;
}

export default function QuranReader({ surah }: QuranReaderProps) {
  const { isPanelOpen, togglePanel, setSurah } = useUIStore();
  const hydrateNotes = useNotesStore((s) => s.hydrateNotes);

  useEffect(() => {
    setSurah(surah.id);
  }, [surah.id, setSurah]);

  // Fetch notes from DB when authenticated
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        getNotesForSurah(surah.id).then((notes) => {
          if (notes) hydrateNotes(notes);
        });
      }
    });
  }, [surah.id, hydrateNotes]);

  const showBismillah = surah.id !== 1 && surah.id !== 9;

  return (
    <div className="relative">
      {/* Main content area */}
      <div
        className={`transition-all duration-300 ${
          isPanelOpen ? "md:mr-96" : ""
        }`}
      >
        {/* Surah header */}
        <div className="text-center py-8 border-b border-border mb-6">
          <h1 className="font-arabic text-4xl text-text-primary mb-2" dir="rtl" lang="ar">
            {surah.name}
          </h1>
          <h2 className="text-xl font-semibold text-text-primary">
            {surah.transliteration}
          </h2>
          <p className="text-text-secondary mt-1">
            {surah.translation} — {surah.total_verses} Ayahs
          </p>
          <span
            className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full ${
              surah.type === "meccan"
                ? "bg-accent/10 text-accent"
                : "bg-text-secondary/10 text-text-secondary"
            }`}
          >
            {surah.type === "meccan" ? "Meccan" : "Medinan"}
          </span>
        </div>

        {/* Bismillah */}
        {showBismillah && (
          <div className="text-center py-6 mb-4">
            <p className="font-arabic text-2xl text-accent" dir="rtl" lang="ar">
              بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
            </p>
          </div>
        )}

        {/* Ayahs */}
        <div className="space-y-2">
          {surah.verses.map((verse) => (
            <AyahBlock key={verse.id} verse={verse} surahId={surah.id} />
          ))}
        </div>
      </div>

      {/* Notes toggle button */}
      <button
        onClick={togglePanel}
        className={`fixed bottom-6 right-6 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 z-30 ${
          isPanelOpen
            ? "bg-accent text-white hover:bg-accent-hover"
            : "bg-surface text-accent border border-border hover:shadow-xl"
        }`}
        aria-label={isPanelOpen ? "Close notes panel" : "Open notes panel"}
      >
        <StickyNote className="w-5 h-5" />
      </button>

      {/* Notes panel */}
      <NotesPanel surah={surah} />
    </div>
  );
}
