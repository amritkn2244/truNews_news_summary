// src/app/my-news/page.tsx
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import NewsCard from "../components/NewsCard";
import { Zap, Settings, SearchX, Lock, ArrowRight } from "lucide-react"; 
import Link from "next/link";
import { redirect } from "next/navigation";
import { getOrCreateProfile, CATEGORY_MAP } from "../lib/profile-utils";

export default async function MyNewsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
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

  // 1. Authenticated User Check (Server-side Guard)
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  // If visitor tries to access directly via URL, bounce them to login
  if (authError || !user) {
    redirect("/login?message=Login to use this feature");
  }

  // 2. Fetch & Map Preferences
  const rawPrefs = await getOrCreateProfile(supabase, user.id);
  const userPrefs = rawPrefs.map((p: string) => {
    const lowerP = p.toLowerCase();
    return CATEGORY_MAP[lowerP] || lowerP;
  });

  // 3. Build the News Query
  let news: any[] = [];
  if (userPrefs.length > 0) {
    let supabaseQuery = supabase
      .from('summaries')
      .select('*')
      .in('category', userPrefs);

    // Search filter logic
    if (query) {
      supabaseQuery = supabaseQuery.or(`title.ilike.%${query}%,summary.ilike.%${query}%`);
    }

    const { data: fetchedNews, error: newsError } = await supabaseQuery
      .order('created_at', { ascending: false });

    if (!newsError) {
      news = fetchedNews || [];
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-black uppercase tracking-[0.3em] text-[10px]">
            <Zap className="h-3 w-3 fill-current" /> Personal Intelligence
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            My<span className="text-blue-600 italic">View</span>
          </h1>
          {query && (
            <p className="text-blue-400 text-sm font-bold">
              Showing results for: <span className="text-white">"{query}"</span>
            </p>
          )}
        </div>

        <Link 
          href="/subscription" 
          className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:border-white/20 transition-all"
        >
          <Settings className="h-4 w-4" /> Customize Interests
        </Link>
      </header>

      {/* Main Content Area */}
      {userPrefs.length === 0 ? (
        <div className="p-12 border border-dashed border-white/10 rounded-[2.5rem] text-center bg-white/5 backdrop-blur-sm">
          <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
             <Settings className="h-6 w-6 text-blue-500" />
          </div>
          <p className="text-slate-400 font-medium mb-6">You haven't selected any news categories for your briefing yet.</p>
          <Link href="/subscription" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-500 transition-all inline-flex items-center gap-2">
            Configure Profile <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      ) : (
        <>
          {news.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="bg-white/5 p-6 rounded-full mb-6">
                <SearchX className="h-10 w-10 text-slate-600" />
              </div>
              <h3 className="text-white font-bold mb-2">No intelligence matches</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">
                We couldn't find any summaries matching <span className="text-blue-400">"{query}"</span> in your subscribed categories.
              </p>
              <Link href="/my-news" className="text-blue-500 text-[10px] font-black uppercase tracking-widest mt-6 hover:text-blue-400 transition-colors">
                Reset Search Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}