"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Shield, Zap, LayoutGrid } from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      title: "AI Synthesis",
      desc: "Distilling global narratives into high-impact, concise summaries.",
      icon: Cpu,
      color: "text-blue-500",
    },
    {
      title: "Global Reach",
      desc: "Real-time data processing from multiple verified international sources.",
      icon: Globe,
      color: "text-emerald-500",
    },
    {
      title: "Zero Bias",
      desc: "Neutral algorithms designed to strip away sensationalism and noise.",
      icon: Shield,
      color: "text-amber-500",
    },
    {
      title: "Instant Insights",
      desc: "Stay ahead with lightning-fast processing and curated intelligence.",
      icon: Zap,
      color: "text-purple-500",
    },
  ];

  const creators = [
    { role: "Architect", name: "Kiran Kumar Jena" },
    { role: "Intelligence", name: "Chinmay Mukhi" },
    { role: "Interface", name: "Alisha Maharana" },
    { role: "Pipeline", name: "Amrit Kumar Nayak" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Glow Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative max-w-5xl mx-auto px-6 py-24 lg:py-32">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <LayoutGrid className="w-3 h-3 text-blue-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">The Manifesto</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-normal uppercase mb-18">
            Information, <span className="text-blue-600">Refined.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed font-medium italic">
            "In an era of noise, clarity is the ultimate luxury."
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-32">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 backdrop-blur-xl transition-all hover:bg-white/8"
            >
              <div className="p-3 rounded-2xl bg-white/5 w-fit mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Architects / Credits Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-16 border-t border-white/5"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {creators.map((creator) => (
              <div key={creator.role}>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 mb-4">{creator.role}</p>
                <p className="text-sm font-bold text-white tracking-wide hover:text-blue-500 transition-colors cursor-default">
                  {creator.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <p className="text-[9px] font-medium uppercase tracking-[0.5em] text-slate-700">
              © 2026 TRUNEWS SYSTEM — ALL RIGHTS RESERVED
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}