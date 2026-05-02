"use client";

import { useState } from "react";
import { ShieldCheck, ArrowRight, Clock, ShieldAlert, X, ExternalLink } from "lucide-react";

export default function NewsCard({ item }: { item: any }) {
  const [showModal, setShowModal] = useState(false);

  // 1. DATA PARSING & HYDRATION FIX
  const isVerified = item.verified_status?.toString().toLowerCase().trim() === "verified";
  const bbcUrl = item.source_url_1 || item.url1;
  const guardianUrl = item.source_url_2 || item.url2;
  const generalUrl = item.source_url || item.link;

  const sourcesString = (item.source_url || "").toLowerCase();
  const hasBBC = sourcesString.includes("bbc") || !!bbcUrl;
  const hasGuardian = sourcesString.includes("guardian") || !!guardianUrl;

  // Fix: Force 'en-US' locale to prevent the "15 Apr" vs "Apr 15" hydration error
  const formattedDate = item.created_at 
    ? new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) 
    : "Recent";

  const statusConfig = isVerified
    ? {
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        icon: <ShieldCheck className="h-3.5 w-3.5" />,
        label: "VERIFIED",
        // Dynamic message based on sources
        message: `Verified by ${[hasBBC ? "BBC" : null, hasGuardian ? "Guardian" : null].filter(Boolean).join(" and ") || "trusted sources"}`
      }
    : {
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
        icon: <ShieldAlert className="h-3.5 w-3.5" />,
        label: "UNVERIFIED",
        message: "Requires manual verification"
      };

  return (
    <>
      <div className="group relative flex flex-col h-full min-h-115 rounded-[2.5rem] bg-white/5 border border-white/10 p-8 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:border-blue-500/30 isolate z-10 hover:z-20">
        
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none">
          <div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[150px] transition-opacity duration-700 opacity-20 group-hover:opacity-40 ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'}`} />
        </div>

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8 relative z-30">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-blue-500/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 border border-blue-500/10 shrink-0">
              {item.category || "General"}
            </span>

            {/* DYNAMIC HOVER BADGE */}
            <div className="relative group/badge">
              <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 border cursor-help transition-all ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color}`}>
                {statusConfig.icon}
                <span className="text-[10px] font-black tracking-widest">{statusConfig.label}</span>
              </div>

              {/* THE POPUP: Triggers on badge hover */}
              <div className="absolute bottom-full left-0 mb-3 w-max max-w-200 opacity-0 scale-95 -translate-y-1 pointer-events-none group-hover/badge:opacity-100 group-hover/badge:scale-100 group-hover/badge:translate-y-0 transition-all duration-300 z-100">
                <div className="rounded-xl border border-white/20 bg-slate-900 px-4 py-2 shadow-2xl backdrop-blur-md">
                  <p className="text-[11px] font-bold text-white whitespace-nowrap">
                    {statusConfig.message}
                  </p>
                </div>
                {/* Little triangle arrow */}
                <div className="ml-4 h-2 w-2 -translate-y-1 rotate-45 border-b border-r border-white/20 bg-slate-900" />
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <h3 className="mb-4 text-2xl font-bold leading-tight text-white group-hover:text-blue-400 transition-colors duration-300 line-clamp-2 min-h-16">
          {item.title || "Headline Loading..."}
        </h3>
        
        <p className="mb-8 line-clamp-4 text-sm leading-relaxed text-slate-400 font-medium grow">
          {(!item.summary || item.summary === "EMPTY") ? "Intelligence report is being processed..." : item.summary}
        </p>

        {/* FOOTER */}
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5 relative z-20">
          <div className="flex items-center gap-2 text-slate-500 text-[11px] font-bold uppercase tracking-widest">
            <Clock className="h-3 w-3" />
            {formattedDate}
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 text-[10px] font-black text-blue-400 hover:text-white transition-all group/btn tracking-normal"
          >
            VIEW FULL REPORT
            <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* MODAL PORTAL */}
      {showModal && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center p-6 backdrop-blur-md bg-black/80">
          <div className="relative w-full max-w-md rounded-[2.5rem] border border-white/20 bg-slate-950 p-8 shadow-2xl">
            <button onClick={() => setShowModal(false)} className="absolute right-6 top-6 text-slate-400 hover:text-white">
              <X size={20} />
            </button>
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-2">Original Coverage</h2>
              <p className="text-sm text-slate-400">Select a verified portal to view the full intelligence report.</p>
            </div>
            <div className="flex flex-col gap-3">
              {hasBBC && (
                <a href={bbcUrl || generalUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-blue-500/50 group/link">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-white p-2 flex items-center justify-center">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg" alt="BBC" />
                    </div>
                    <span className="font-bold text-white">BBC News</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500 group-hover/link:text-blue-400" />
                </a>
              )}
              {hasGuardian && (
                <a href={guardianUrl || generalUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-blue-500/50 group/link">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-[#052962] p-2 flex items-center justify-center">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/7/75/The_Guardian_2018.svg" alt="Guardian" />
                    </div>
                    <span className="font-bold text-white">The Guardian</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500 group-hover/link:text-blue-400" />
                </a>
              )}
            </div>
          </div>
          <div className="absolute inset-0 -z-10" onClick={() => setShowModal(false)} />
        </div>
      )}
    </>
  );
}