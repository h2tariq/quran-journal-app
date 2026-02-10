"use client";

import { useState, useMemo } from "react";
import type { SurahMeta } from "@/lib/types";
import SurahCard from "./surah-card";
import SearchBar from "./search-bar";

export default function SurahList({ surahs }: { surahs: SurahMeta[] }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return surahs;
    const q = search.toLowerCase();
    return surahs.filter(
      (s) =>
        s.transliteration.toLowerCase().includes(q) ||
        s.translation.toLowerCase().includes(q) ||
        s.name.includes(search) ||
        s.id.toString() === q
    );
  }, [surahs, search]);

  return (
    <div>
      <div className="max-w-md mx-auto mb-8">
        <SearchBar value={search} onChange={setSearch} />
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-text-secondary py-12">No surahs found for &ldquo;{search}&rdquo;</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((surah) => (
            <SurahCard key={surah.id} surah={surah} />
          ))}
        </div>
      )}
    </div>
  );
}
