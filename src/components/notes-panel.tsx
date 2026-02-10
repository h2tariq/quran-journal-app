"use client";

import { useEffect, useState } from "react";
import { X, BookOpen, MessageSquare, LogIn } from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { useNotesStore } from "@/stores/notes-store";
import { createClient } from "@/lib/supabase/client";
import { saveNote } from "@/app/actions/notes";
import NoteEditor from "./note-editor";
import type { SurahFull } from "@/lib/types";
import type { User } from "@supabase/supabase-js";

interface NotesPanelProps {
  surah: SurahFull;
}

export default function NotesPanel({ surah }: NotesPanelProps) {
  const { isPanelOpen, selectedAyah, closePanel } = useUIStore();
  const { getSurahNote, getAyahNote, setSurahNote, setAyahNote } =
    useNotesStore();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isPanelOpen) {
        closePanel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPanelOpen, closePanel]);

  const handleSurahNoteSave = async (value: string) => {
    setSurahNote(surah.id, value);
    const result = await saveNote(surah.id, 0, value);
    if (result.error) throw new Error(result.error);
  };

  const handleAyahNoteSave = async (ayahId: number, value: string) => {
    setAyahNote(surah.id, ayahId, value);
    const result = await saveNote(surah.id, ayahId, value);
    if (result.error) throw new Error(result.error);
  };

  const selectedVerse = selectedAyah
    ? surah.verses.find((v) => v.id === selectedAyah)
    : null;

  const signInWithGoogle = () => {
    const supabase = createClient();
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${window.location.pathname}`,
      },
    });
  };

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

          {/* Auth gate */}
          {authLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : !user ? (
            <div className="text-center py-8">
              <LogIn className="w-8 h-8 text-text-secondary mx-auto mb-3" />
              <p className="text-sm text-text-secondary mb-4">
                Sign in to save your notes
              </p>
              <button
                onClick={signInWithGoogle}
                className="flex items-center justify-center gap-2 px-4 py-2 text-sm bg-background border border-border rounded-lg hover:bg-border/50 transition-colors text-text-primary"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Sign in with Google
              </button>
            </div>
          ) : (
            <>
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
                  onSave={handleSurahNoteSave}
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
                    <p
                      className="font-arabic text-base leading-loose text-text-primary"
                      dir="rtl"
                      lang="ar"
                    >
                      {selectedVerse.text}
                    </p>
                    <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                      {selectedVerse.translation}
                    </p>
                  </div>
                  <NoteEditor
                    key={selectedAyah}
                    value={getAyahNote(surah.id, selectedAyah)}
                    onSave={(value) => handleAyahNoteSave(selectedAyah, value)}
                    placeholder={`Your reflections on ayah ${selectedAyah}...`}
                  />
                </div>
              )}

              {!selectedAyah && (
                <p className="text-sm text-text-secondary text-center py-8">
                  Click on an ayah to add notes for it
                </p>
              )}
            </>
          )}
        </div>
      </aside>
    </>
  );
}
