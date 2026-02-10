"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface NoteEditorProps {
  value: string;
  onSave: (value: string) => void;
  placeholder?: string;
}

export default function NoteEditor({ value, onSave, placeholder = "Write your notes..." }: NoteEditorProps) {
  const [text, setText] = useState(value);
  const [saved, setSaved] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pendingValueRef = useRef<string | null>(null);
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;

  useEffect(() => {
    setText(value);
  }, [value]);

  const debouncedSave = useCallback(
    (newValue: string) => {
      pendingValueRef.current = newValue;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        onSaveRef.current(newValue);
        pendingValueRef.current = null;
        setSaved(true);
        setTimeout(() => setSaved(false), 1500);
      }, 500);
    },
    []
  );

  // Flush any pending save on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        if (pendingValueRef.current !== null) {
          onSaveRef.current(pendingValueRef.current);
        }
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setText(newValue);
    setSaved(false);
    debouncedSave(newValue);
  };

  return (
    <div className="relative">
      <textarea
        value={text}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full min-h-[120px] p-3 bg-background border border-border rounded-lg text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent resize-y transition-colors"
      />
      {saved && (
        <span className="absolute bottom-3 right-3 text-xs text-accent animate-pulse">
          Saved
        </span>
      )}
    </div>
  );
}
