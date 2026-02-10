"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type SaveStatus = "idle" | "saving" | "saved" | "error";

interface NoteEditorProps {
  value: string;
  onSave: (value: string) => void | Promise<void>;
  placeholder?: string;
}

export default function NoteEditor({ value, onSave, placeholder = "Write your notes..." }: NoteEditorProps) {
  const [text, setText] = useState(value);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const statusTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pendingValueRef = useRef<string | null>(null);
  const onSaveRef = useRef(onSave);

  useEffect(() => {
    onSaveRef.current = onSave;
  }, [onSave]);

  useEffect(() => {
    setText(value);
  }, [value]);

  // Clean up status timeout on unmount
  useEffect(() => {
    return () => {
      if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
    };
  }, []);

  const debouncedSave = useCallback(
    (newValue: string) => {
      pendingValueRef.current = newValue;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(async () => {
        setSaveStatus("saving");
        try {
          await onSaveRef.current(newValue);
          pendingValueRef.current = null;
          setSaveStatus("saved");
          if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
          statusTimeoutRef.current = setTimeout(() => setSaveStatus("idle"), 1500);
        } catch {
          setSaveStatus("error");
          if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
          statusTimeoutRef.current = setTimeout(() => setSaveStatus("idle"), 3000);
        }
      }, 500);
    },
    []
  );

  // Flush any pending save on unmount (best-effort, fire-and-forget)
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
    setSaveStatus("idle");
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
      {saveStatus === "saving" && (
        <span className="absolute bottom-3 right-3 text-xs text-text-secondary">
          Saving...
        </span>
      )}
      {saveStatus === "saved" && (
        <span className="absolute bottom-3 right-3 text-xs text-accent">
          Saved
        </span>
      )}
      {saveStatus === "error" && (
        <span className="absolute bottom-3 right-3 text-xs text-red-500">
          Save failed
        </span>
      )}
    </div>
  );
}
