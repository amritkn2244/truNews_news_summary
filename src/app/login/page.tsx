"use client";

import { useState, useEffect, Suspense } from "react";
import { createClient } from "../lib/supabase";
import { useRouter, useSearchParams } from "next/navigation"; // Added useSearchParams
import { LayoutGrid, Mail, Lock, ArrowRight, UserPlus, Zap, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// 1. Create a sub-component to handle SearchParams safely in Next.js
function LoginContent() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  // 2. Capture the "Login to use this feature" message from the URL
  useEffect(() => {
    const msg = searchParams.get("message");
    if (msg) setMessage(msg);
  }, [searchParams]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    if (isSignUp) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
      } else {
        if (data?.session) {
          setIsRedirecting(true);
          router.push("/subscription");
        } else {
          setMessage("Account created! Please check your email for confirmation.");
          setLoading(false);
        }
      }
    } else {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
      } else {
        setIsRedirecting(true);
        router.refresh();
        router.push("/my-news");
      }
    }
  };

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center p-6">
      {/* Immersion Overlay */}
      <AnimatePresence>
        {isRedirecting && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-[#0a0a0b] z-100 flex flex-col items-center justify-center text-center px-6"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Zap className="h-16 w-16 text-blue-500 fill-blue-500/20 mb-6" />
            </motion.div>
            <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">
              {isSignUp ? "Initializing Identity..." : "Authenticating Session..."}
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-medium max-w-xs italic">
              {isSignUp 
                ? "Configuring your personalized neural news pipeline." 
                : "Syncing your intelligence feed with the global node."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md space-y-8 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
        {/* Subtle Background Pulse */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 blur-[100px] rounded-full" />
        
        <div className="text-center relative z-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-900/40">
            {isSignUp ? <UserPlus className="h-7 w-7 text-white" /> : <LayoutGrid className="h-7 w-7 text-white" />}
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white">
            {isSignUp ? "Create Profile" : "Welcome Back"}
          </h2>
          <p className="mt-2 text-sm font-medium text-slate-500">
            {isSignUp ? "Join the future of intelligence" : "Access your personalized intelligence feed"}
          </p>
        </div>

        <form onSubmit={handleAuth} className="mt-8 space-y-6 relative z-10">
          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-center text-[10px] font-black uppercase tracking-widest text-red-400">
              {error}
            </motion.div>
          )}
          
          {/* THE "LOGIN TO USE THIS FEATURE" MESSAGE UI */}
          {message && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="rounded-xl bg-blue-500/10 border border-blue-500/30 p-4 flex items-center gap-3 text-left text-[10px] font-black uppercase tracking-widest text-blue-400"
            >
              <Info className="h-4 w-4 shrink-0" />
              {message}
            </motion.div>
          )}

          <div className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 py-4 pl-12 pr-4 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 py-4 pl-12 pr-4 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || isRedirecting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-blue-500 disabled:opacity-50 shadow-lg shadow-blue-900/20 active:scale-95"
          >
            {loading ? "Processing..." : isSignUp ? "Create" : "Login"}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        <div className="text-center text-[10px] font-black uppercase tracking-widest text-slate-600 relative z-10">
          {isSignUp ? "Already a  Member?" : "Don't have an account?"}{" "}
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-blue-500 hover:text-blue-400 transition-colors"
          >
            {isSignUp ? "Sign In" : "Register Now"}
          </button>
        </div>
      </div>
    </div>
  );
}

// 3. Final Export wrapped in Suspense (Required for useSearchParams in Next.js)
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0b]" />}>
      <LoginContent />
    </Suspense>
  );
}