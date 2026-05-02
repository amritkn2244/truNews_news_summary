"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Zap, Check, Plus, X, Loader2, Save, Mail, Activity, Hash, ChevronRight, Lock, UserPlus, LogIn, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CATEGORY_MAP, REVERSE_CATEGORY_MAP } from "../lib/profile-utils";

const CATEGORIES = ["Technology", "Sports", "Finance", "Health", "Politics", "World"];

export default function SubscriptionPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sendEmail, setSendEmail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    async function loadProfile() {
      const { data: { user: activeUser } } = await supabase.auth.getUser();
      if (!activeUser) {
        setUser(null);
        setShowAuthModal(true);
        setLoading(false);
        return;
      }
      setUser(activeUser);
      const { data } = await supabase.from('profiles').select('preferences, send_email').eq('id', activeUser.id).maybeSingle();
      if (data?.preferences) {
        const dbPrefs = Array.isArray(data.preferences) ? data.preferences : JSON.parse(data.preferences || "[]");
        setSelected(dbPrefs.map((p: string) => REVERSE_CATEGORY_MAP[p] || p));
      }
      if (data) setSendEmail(data.send_email ?? false);
      setLoading(false);
    }
    loadProfile();
  }, []);

  const toggleCategory = (cat: string) => {
    setSelected(prev => prev.includes(cat) ? prev.filter(i => i !== cat) : [...prev, cat]);
  };

  const handleSave = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setSaving(true);
    const dbPrefs = selected.map(cat => CATEGORY_MAP[cat] || cat.toLowerCase());
    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      preferences: dbPrefs,
      send_email: sendEmail
    }, { onConflict: 'id' });

    setSaving(false);
    if (!error) {
      setShowSaveToast(true);
      setTimeout(() => setShowSaveToast(false), 3000);
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-black">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="h-6 w-6 border border-blue-500 border-t-transparent rounded-full" />
    </div>
  );

  return (
    <div className="relative min-h-screen bg-black/200 text-white selection:bg-blue-500 font-sans overflow-x-hidden">

      {/* 1. SUCCESS TOAST */}
      <AnimatePresence>
        {showSaveToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-10 left-1/2 z-200 flex items-center gap-3 px-6 py-4 bg-zinc-900 border border-blue-500/50 shadow-[0_0_30px_-10px_rgba(59,130,246,0.5)]"
          >
            <CheckCircle2 className="h-5 w-5 text-blue-500" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Changes Saved Successfully</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. GUEST BANNER */}
      {!user && (
        <motion.div initial={{ y: -50 }} animate={{ y: 0 }} className="sticky top-0 z-110 w-full bg-blue-600 py-2 px-6 flex items-center justify-center gap-3">
          <AlertCircle className="h-4 w-4 text-white" />
          <p className="text-[10px] font-black uppercase tracking-widest">Changes will not be saved, as you are viewing as a guest.</p>
        </motion.div>
      )}

      {/* 3. AUTH MODAL */}
      <AnimatePresence>
        {showAuthModal && !user && (
          <div className="fixed inset-0 z-120 flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAuthModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-md bg-zinc-900 border border-white/10 p-10 text-center">
              <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 text-zinc-600 hover:text-white transition-colors"><X className="h-5 w-5" /></button>
              <div className="w-16 h-16 bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6 rotate-45"><Lock className="h-6 w-6 text-blue-500 -rotate-45" /></div>
              <h2 className="text-xl font-black uppercase italic tracking-tighter mb-2">SUBSCRIPTIONS</h2>
              <p className="text-zinc-500 text-sm mb-8 leading-relaxed">To customize your feed, you need to login.</p>
              <div className="grid grid-cols-1 gap-3">
                <Link href="/login" className="flex items-center justify-center gap-3 py-4 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-500 transition-all"><LogIn className="h-4 w-4" /> Proceed to Login</Link>
                {/* <Link href="/signup" className="flex items-center justify-center gap-3 py-4 bg-transparent border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/5 transition-all"><UserPlus className="h-4 w-4" /> Create Profile</Link> */}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-16 border-b border-white/10 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 flex items-center justify-center rounded-sm rotate-45"><Zap className="h-5 w-5 text-white -rotate-45" /></div>
            <div>
              <h1 className="text-3xl font-black uppercase tracking-normal">SUBSCRIPTIONS</h1>
              <p className="text-[10px] font-mono text-zinc-500 tracking-[0.2em] uppercase">{user ? `User: ${user.email.split('@')[0]}` : "Mode: Guest_ReadOnly"}</p>
            </div>
          </div>
          <button onClick={handleSave} disabled={saving} className="group flex items-center gap-4 px-8 py-4 bg-white text-black hover:bg-blue-600 hover:text-white transition-all duration-300 disabled:opacity-50">
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">{saving ? "Syncing" : "Save Changes"}</span>
            {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* LEFT: NODES SELECTION */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 mb-8 text-zinc-500"><Activity className="h-3 w-3" /><span className="text-[9px] font-black uppercase tracking-[0.3em]">Customize Your Feeds</span></div>
            <div className="grid grid-cols-1 gap-3">
              {CATEGORIES.map((cat, i) => {
                const isSelected = selected.includes(cat);
                return (
                  <div key={cat} onClick={() => toggleCategory(cat)} className={`group cursor-pointer flex items-center justify-between p-6 border transition-all duration-300 ${isSelected ? "border-blue-500 bg-blue-500/0.03" : "border-white/5 bg-zinc-900/10 hover:border-white/20"}`}>
                    <div className="flex items-center gap-6">
                      <span className={`font-mono text-xs transition-colors ${isSelected ? "text-blue-500" : "text-zinc-700"}`}>[ 0{i + 1} ]</span>
                      <h2 className={`text-lg font-black uppercase italic tracking-tight transition-all ${isSelected ? "text-white translate-x-1" : "text-zinc-500 group-hover:text-zinc-300"}`}>{cat}</h2>
                    </div>
                    <div className={`h-10 w-10 flex items-center justify-center border transition-all ${isSelected ? "border-blue-500 bg-blue-500 text-white" : "border-white/5 text-zinc-800"}`}>{isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: CONFIGURATION STACK */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* EMAIL MODULE */}
            <div className="bg-zinc-900/50 border border-white/5 p-8 space-y-8 rounded-2xl">
              <div className="flex items-start justify-between gap-4">
                <div className="shrink-0 flex items-center gap-3 pt-1">
                  <Mail className={`h-4 w-4 ${sendEmail ? "text-blue-500" : "text-zinc-600"}`} />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 leading-tight">Email</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 leading-tight">News</span>
                  </div>
                </div>

                <div className="flex-1 border-l border-white/5 pl-6 flex items-center justify-between gap-4"> 
                  <p className="text-[11px] text-zinc-500 leading-relaxed uppercase tracking-widest font-medium italic">
                    Get summaries directly in your email
                  </p>
                  <div
                    onClick={() => setSendEmail(!sendEmail)}
                    className={`shrink-0 w-12 h-6 cursor-pointer rounded-full p-1 transition-colors duration-500 ${sendEmail ? "bg-blue-600" : "bg-zinc-800"}`}
                  >
                    <motion.div animate={{ x: sendEmail ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <p className="text-[11px] text-zinc-600 uppercase tracking-widest font-bold">
                  Status: <span className={sendEmail ? "text-blue-500" : "text-zinc-800 ml-2"}>{sendEmail ? "Linked" : "Disconnected"}</span>
                </p>
              </div>
            </div>

            {/* SELECTION PREVIEW */}
            <div className="bg-zinc-900/50   border border-white/5 p-8 rounded-2xl flex flex-col min-h-75">
              <div className="flex items-center gap-3 mb-8 text-zinc-500">
                <Hash className="h-3 w-3" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em]">Selected Feeds</span>
              </div>
              <div className="flex-1 space-y-3">
                <AnimatePresence mode="popLayout">
                  {selected.map((item) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center justify-between p-4 bg-white/2 border-l border-blue-500"
                    >
                      <span className="text-xs font-black uppercase italic tracking-widest text-white">{item}</span>
                      <X className="h-3 w-3 text-zinc-600 hover:text-red-500 cursor-pointer" onClick={() => toggleCategory(item)} />
                    </motion.div>
                  ))}
                </AnimatePresence>
                {selected.length === 0 && (
                  <div className="h-full flex items-center justify-center border border-dashed border-white/5 rounded-lg p-8">
                    <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">No Active Feeds</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}