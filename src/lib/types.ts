export interface SurahMeta {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  type: "meccan" | "medinan";
  total_verses: number;
}

export interface Verse {
  id: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface SurahFull extends SurahMeta {
  verses: Verse[];
}

export interface SurahNotes {
  surahNote: string;
  ayahNotes: Record<number, string>;
  lastModified: number;
}

export type NotesMap = Record<number, SurahNotes>;

export interface DBNote {
  id: string;
  user_id: string;
  surah_id: number;
  ayah_id: number;
  content: string;
  created_at: string;
  updated_at: string;
}
