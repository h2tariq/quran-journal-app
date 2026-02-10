"use client";

export default function NoteIndicator() {
  return (
    <span
      className="inline-block w-2 h-2 rounded-full bg-accent ml-1 shrink-0"
      title="Has notes"
      aria-label="This ayah has notes"
    />
  );
}
