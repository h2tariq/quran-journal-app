"use client";

import { useEffect } from "react";
import { X, BookOpen, MessageSquare } from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { useNotesStore } from "@/stores/notes-store";
import NoteEditor from "./note-editor";
import type { SurahFull } from "@/lib/types";

interface NotesPanelProps {
  surah: SurahFull;
}

export default function NotesPanel({ surah }: NotesPanelProps) {
  const { isPanelOpen, selectedAyah, closePanel } = useUIStore();
  const { getSurahNote, getAyahNote, setSurahNote, setAyahNote } = useNotesStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isPanelOpen) {
        closePanel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPanelOpen, closePanel]);

  const selectedVerse = selectedAyah
    ? surah.verses.find((v) => v.id === selectedAyah)
    : null;

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isPanelOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={closePanel}
        />
      )}

      {/* Panel */}
      <aside
        className={`fixed top-14 right-0 h-[calc(100vh-3.5rem)] w-full max-w-sm bg-surface border-l border-border z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isPanelOpen ? "translate-x-0" : "translate-x-full"
        } md:w-96`}
        aria-label="Notes panel"
        role="complementary"
      >
        <div className="p-4">
          {/* Panel header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-text-primary">Notes</h2>
            <button
              onClick={closePanel}
              className="p-1.5 rounded-lg hover:bg-background transition-colors"
              aria-label="Close notes panel"
            >
              <X className="w-4 h-4 text-text-secondary" />
            </button>
          </div>

          {/* Surah notes section */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-medium text-text-primary">
                Surah Notes — {surah.transliteration}
              </h3>
            </div>
            <NoteEditor
              value={getSurahNote(surah.id)}
              onSave={(value) => setSurahNote(surah.id, value)}
              placeholder={`Notes about Surah ${surah.transliteration}...`}
            />
          </div>

          {/* Ayah notes section */}
          {selectedAyah && selectedVerse && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-accent" />
                <h3 className="text-sm font-medium text-text-primary">
                  Ayah {selectedAyah} Notes
                </h3>
              </div>
              <div className="mb-3 p-3 bg-background rounded-lg border border-border">
                <p className="font-arabic text-base leading-loose text-text-primary" dir="rtl" lang="ar">
                  {selectedVerse.text}
                </p>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                  {selectedVerse.translation}
                </p>
              </div>
              <NoteEditor
                key={selectedAyah}
                value={getAyahNote(surah.id, selectedAyah)}
                onSave={(value) => setAyahNote(surah.id, selectedAyah, value)}
                placeholder={`Your reflections on ayah ${selectedAyah}...`}
              />
            </div>
          )}

          {!selectedAyah && (
            <p className="text-sm text-text-secondary text-center py-8">
              Click on an ayah to add notes for it
            </p>
          )}
        </div>
      </aside>
    </>
  );
}
