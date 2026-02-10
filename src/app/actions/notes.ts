"use server";

import { createClient } from "@/lib/supabase/server";
import type { NotesMap, DBNote } from "@/lib/types";

export async function saveNote(
  surahId: number,
  ayahId: number,
  content: string
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const trimmed = content.trim();

  // Empty content = delete the note
  if (!trimmed) {
    await supabase
      .from("notes")
      .delete()
      .eq("user_id", user.id)
      .eq("surah_id", surahId)
      .eq("ayah_id", ayahId);
    return { success: true };
  }

  // Upsert note
  const { error } = await supabase.from("notes").upsert(
    {
      user_id: user.id,
      surah_id: surahId,
      ayah_id: ayahId,
      content: trimmed,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,surah_id,ayah_id" }
  );

  if (error) return { error: error.message };
  return { success: true };
}

export async function getNotesForSurah(
  surahId: number
): Promise<NotesMap | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("user_id", user.id)
    .eq("surah_id", surahId);

  if (error || !data) return null;

  // Transform DB rows into NotesMap format
  const notes = data as DBNote[];
  const surahNote = notes.find((n) => n.ayah_id === 0)?.content ?? "";
  const ayahNotes: Record<number, string> = {};

  for (const note of notes) {
    if (note.ayah_id !== 0) {
      ayahNotes[note.ayah_id] = note.content;
    }
  }

  return {
    [surahId]: {
      surahNote,
      ayahNotes,
      lastModified: Date.now(),
    },
  };
}
