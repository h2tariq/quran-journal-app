export default function SurahLoading() {
  return (
    <div className="min-h-screen">
      {/* Header skeleton */}
      <div className="border-b border-border bg-surface/80 h-14" />

      <div className="max-w-4xl mx-auto px-4 py-4">
        {/* Surah header skeleton */}
        <div className="text-center py-8 border-b border-border mb-6 animate-pulse">
          <div className="h-10 w-48 bg-border/50 rounded mx-auto mb-2" />
          <div className="h-6 w-32 bg-border/50 rounded mx-auto mb-1" />
          <div className="h-4 w-44 bg-border/50 rounded mx-auto" />
        </div>

        {/* Ayah skeletons */}
        <div className="space-y-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="p-4 rounded-xl animate-pulse">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-border/50" />
                <div className="flex-1 space-y-3">
                  <div className="h-8 bg-border/50 rounded w-3/4 ml-auto" />
                  <div className="h-4 bg-border/50 rounded w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
