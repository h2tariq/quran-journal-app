import Link from "next/link";
import type { SurahMeta } from "@/lib/types";

export default function SurahCard({ surah }: { surah: SurahMeta }) {
  return (
    <Link href={`/surah/${surah.id}`}>
      <div className="bg-surface border border-border rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-accent">{surah.id}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors truncate">
                {surah.transliteration}
              </h3>
              <span className="font-arabic text-lg text-text-primary shrink-0" dir="rtl" lang="ar">
                {surah.name}
              </span>
            </div>
            <p className="text-sm text-text-secondary mt-0.5">{surah.translation}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-text-secondary">{surah.total_verses} ayahs</span>
              <span className="text-xs text-border">|</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                surah.type === "meccan"
                  ? "bg-accent/10 text-accent"
                  : "bg-text-secondary/10 text-text-secondary"
              }`}>
                {surah.type === "meccan" ? "Meccan" : "Medinan"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
