// src/app/page.tsx
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import NewsCard from "./components/NewsCard";
import { SearchX } from "lucide-react";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  // 1. Initialize Supabase and Grab Search Query
  const cookieStore = await cookies();
  const query = (await searchParams).q || "";

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch { /* Ignored in Server Components */ }
        },
      },
    }
  );

  // 2. Build the Global News Query
  let newsQuery = supabase
    .from('summaries')
    .select('*');

  // ACTION: Apply search filter if query exists
  if (query) {
    newsQuery = newsQuery.or(`title.ilike.%${query}%,summary.ilike.%${query}%`);
  }

  const { data: news, error } = await newsQuery.order('created_at', { ascending: false });

  if (error) {
    console.error("Supabase Error:", error.message);
    return <div className="text-red-500 p-10 text-center font-bold">Failed to load insights.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      <header className="flex flex-col gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl uppercase italic">
            Global <span className="text-blue-600 not-italic">Insights</span>
          </h1>
          <p className="text-slate-500 max-w-2xl text-base md:text-lg font-medium leading-relaxed">
            The latest AI-summarized reports across Tech, Science, and World News.
          </p>
        </div>

        {/* Show a "Results for..." tag if searching */}
        {query && (
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full w-fit">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Searching:</span>
            <span className="text-xs text-white font-bold">"{query}"</span>
          </div>
        )}
      </header>

      {/* 3. The Responsive News Grid */}
      {news?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-white/5 rounded-[3rem]">
          <SearchX className="h-10 w-10 text-slate-800 mb-4" />
          <p className="text-slate-500 font-medium italic">No global insights found matching "{query}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news?.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}