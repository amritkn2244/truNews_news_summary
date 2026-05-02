export async function getOrCreateProfile(supabase: any, userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({ id: userId }, { onConflict: 'id' })
    .select('preferences')
    .single();

  if (error) {
    console.error("Utility Error:", error.message);
    return [];
  }

  console.log("RAW DATA FROM DB:", JSON.stringify(data, null, 2));

  if (data && data.preferences) {
    const prefs = Array.isArray(data.preferences) 
      ? data.preferences 
      : JSON.parse(data.preferences || "[]");
      
    return prefs;
  }

  return [];
}

// FIX: Keys are now lowercase to match your page.tsx normalization
export const CATEGORY_MAP: Record<string, string> = {
  "technology": "tech",
  "sports": "sports",
  "finance": "finance",
  "health": "health",
  "entertainment": "entertainment",
  "politics": "politics"
};

// This reverse map will still work perfectly for the UI
export const REVERSE_CATEGORY_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_MAP).map(([key, value]) => [value, key])
);