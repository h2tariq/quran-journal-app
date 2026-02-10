import Header from "@/components/header";
import SurahList from "@/components/surah-list";
import { getAllSurahs } from "@/lib/quran-data";

export default function HomePage() {
  const surahs = getAllSurahs();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-text-primary">Browse the Quran</h2>
          <p className="text-text-secondary mt-1">Select a surah to begin reading and journaling</p>
        </div>
        <SurahList surahs={surahs} />
      </main>
    </div>
  );
}
