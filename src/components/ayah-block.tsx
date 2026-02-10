"use client";

import { useUIStore } from "@/stores/ui-store";
import { useNotesStore } from "@/stores/notes-store";
import NoteIndicator from "./note-indicator";
import { cn } from "@/lib/utils";
import type { Verse } from "@/lib/types";

interface AyahBlockProps {
  verse: Verse;
  surahId: number;
}

export default function AyahBlock({ verse, surahId }: AyahBlockProps) {
  const { selectedAyah, selectAyah } = useUIStore();
  const hasNote = useNotesStore((state) => state.hasAyahNote(surahId, verse.id));
  const isSelected = selectedAyah === verse.id;

  return (
    <button
      onClick={() => selectAyah(verse.id)}
      className={cn(
        "w-full text-left p-4 rounded-xl border transition-all duration-200 group",
        isSelected
          ? "border-accent bg-accent/5 shadow-sm"
          : "border-transparent hover:border-border hover:bg-surface"
      )}
      aria-label={`Ayah ${verse.id}. Click to open notes.`}
    >
      <div className="flex items-start gap-3">
        <div className="flex items-center gap-1 pt-1 shrink-0">
          <span className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
            isSelected
              ? "bg-accent text-white"
              : "bg-accent/10 text-accent group-hover:bg-accent/20"
          )}>
            {verse.id}
          </span>
          {hasNote && <NoteIndicator />}
        </div>
        <div className="flex-1 min-w-0">
          <p
            className="font-arabic text-2xl leading-[2.2] text-text-primary mb-3"
            dir="rtl"
            lang="ar"
          >
            {verse.text}
          </p>
          <p className="text-sm leading-relaxed text-text-secondary">
            {verse.translation}
          </p>
        </div>
      </div>
    </button>
  );
}
