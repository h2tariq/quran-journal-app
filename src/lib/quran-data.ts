import type { SurahMeta, SurahFull } from "./types";
import allSurahs from "quran-json/dist/chapters/en/index.json";

export function getAllSurahs(): SurahMeta[] {
  return allSurahs as SurahMeta[];
}

export function getSurahById(id: number): SurahFull | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const surah = require(`quran-json/dist/chapters/en/${id}.json`);
    return surah as SurahFull;
  } catch {
    return null;
  }
}

export function getAllSurahIds(): number[] {
  return allSurahs.map((s) => s.id);
}
