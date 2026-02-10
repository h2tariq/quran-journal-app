import { notFound } from "next/navigation";
import Header from "@/components/header";
import QuranReader from "@/components/quran-reader";
import { getSurahById, getAllSurahIds } from "@/lib/quran-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSurahIds().map((id) => ({ id: id.toString() }));
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => {
    const surah = getSurahById(Number(id));
    if (!surah) return { title: "Not Found" };
    return {
      title: `${surah.transliteration} — Quran Journal`,
      description: `Read and journal about Surah ${surah.transliteration} (${surah.translation})`,
    };
  });
}

export default async function SurahPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const surah = getSurahById(Number(id));

  if (!surah) notFound();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-4">
        <QuranReader surah={surah} />
      </main>
    </div>
  );
}
