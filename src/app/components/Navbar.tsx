"use client";

import { useState, useEffect, useRef } from "react";
// Added LogIn icon to imports
import { Search, Zap, Globe, UserCheck, Info, LogOut, LogIn, User, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createBrowserClient } from "@supabase/ssr";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const navLinks = [
    { name: "General", href: "/", icon: Globe },
    { name: "My News", href: "/my-news", icon: Zap },
    { name: "Subscription", href: "/subscription", icon: UserCheck },
    { name: "About", href: "/about", icon: Info },
  ];

  useEffect(() => {
    const initAuth = async () => {
      const { data: { user: activeUser } } = await supabase.auth.getUser();
      setUser(activeUser);
      setLoading(false);
    };
    initAuth();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsProfileOpen(false);
    router.refresh();
    router.push("/login");
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    const params = new URLSearchParams(window.location.search);
    if (value) params.set("q", value);
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0a0a0b]/80 backdrop-blur-xl px-4 md:px-6 py-3 flex items-center justify-between">
      
      {/* 1. Mobile Menu Toggle */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden p-2 text-slate-400 hover:text-white transition-all"
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* 2. Brand Logo */}
      <Link href="/" className="flex items-center justify-center min-w-25 md:min-w-40 h-10 group overflow-hidden relative">
        <div className="relative flex items-center justify-center w-full scale-75 md:scale-100">
          <motion.span
            animate={{ x: [-60, -10, -10, -60], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3, times: [0, 0.4, 0.6, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 2 }}
            className="absolute text-lg md:text-xl font-black tracking-tighter text-white uppercase"
          >
            tru
          </motion.span>
          <motion.span
            animate={{ x: [60, 40, 40, 60], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3, times: [0, 0.4, 0.6, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 2 }}
            className="absolute text-lg md:text-xl font-black tracking-tighter text-blue-500 uppercase"
          >
            News
          </motion.span>
        </div>
      </Link>

      {/* 3. Main Navigation Links (Desktop) */}
      <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5 relative">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors z-10 ${
                isActive ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <link.icon className="h-3.5 w-3.5" />
              {link.name}
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-blue-600 rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* 4. Right Section */}
      <div className="flex items-center gap-2 md:gap-4 relative">
        
        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search News..."
            className="bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-32 md:w-40 focus:md:w-60 transition-all"
          />
        </div>

        {/* PROFILE IDENTITY PILL */}
        <div 
          className="relative"
          onMouseEnter={() => setIsProfileOpen(true)}
          onMouseLeave={() => setIsProfileOpen(false)}
        >
          {loading ? (
            <div className="h-11 w-11 bg-white/5 animate-pulse rounded-full" />
          ) : (
            <motion.div
              animate={{ 
                width: isProfileOpen ? "auto" : "44px",
                borderRadius: "9999px" 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`h-11 flex items-center overflow-hidden cursor-pointer border border-white/10 bg-linear-to-br shadow-xl group relative z-50 ${
                isProfileOpen ? "px-3 gap-3" : "justify-center"
              } ${user
                ? user.email === "admin@gmail.com"
                  ? "from-amber-500/20 to-orange-600/20 border-amber-500/30"
                  : "from-blue-600/20 to-blue-800/20 border-blue-500/30"
                : "from-slate-800/50 to-slate-900/50"
              }`}
            >
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                user ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-500"
              }`}>
                <User className="h-4 w-4" />
              </div>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, width: 0, x: -10 }}
                    animate={{ opacity: 1, width: "auto", x: 0 }}
                    exit={{ opacity: 0, width: 0, x: -10 }}
                    className="flex flex-col pr-2 whitespace-nowrap overflow-hidden"
                  >
                    <span className="text-[10px] font-black text-white leading-tight">
                      {user ? user.email.split('@')[0] : "Guest"}
                    </span>
                    <span className={`text-[8px] font-bold uppercase tracking-widest ${
                      user?.email === "admin@gmail.com" ? "text-amber-400" : "text-blue-400"
                    }`}>
                      {user ? (user.email === "admin@gmail.com" ? "System Admin" : "Subscriber") : "Visitor"}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* DROPDOWN MENU */}
          <AnimatePresence>
            {isProfileOpen && (
              <>
                <div className="absolute top-10 right-0 w-full h-6 bg-transparent z-40" />
                
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-14 w-52 bg-[#0a0a0b]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 shadow-2xl z-50 origin-top-right"
                >
                  <div className="px-3 py-2 border-b border-white/5 mb-2">
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                        {user ? "Signed in as" : "Current Status"}
                    </p>
                    <p className="text-[10px] font-black text-white truncate">{user?.email || "VISITOR"}</p>
                  </div>
                  
                  {/* FIX: Conditional Rendering for the Button */}
                  {user ? (
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all text-[10px] font-black uppercase tracking-widest group"
                    >
                      <LogOut className="h-3.5 w-3.5 group-hover:rotate-12 transition-transform" />
                      Terminate Session
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-blue-400 hover:bg-blue-500/10 transition-all text-[10px] font-black uppercase tracking-widest group"
                    >
                      <LogIn className="h-3.5 w-3.5 group-hover:-translate-y-0.5 transition-transform" />
                      LOGIN
                    </Link>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 5. Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-16 w-full h-screen bg-[#0a0a0b] z-60 p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border ${
                    pathname === link.href ? "bg-blue-600 border-blue-400 text-white" : "bg-white/5 border-white/5 text-slate-400"
                  }`}
                >
                  <link.icon className="h-5 w-5" />
                  <span className="font-bold text-sm tracking-widest uppercase">{link.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}