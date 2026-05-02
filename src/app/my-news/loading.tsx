export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-12 w-48 bg-white/5 rounded-2xl mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-64 bg-white/5 rounded-[2.5rem]" />
        ))}
      </div>
    </div>
  );
}