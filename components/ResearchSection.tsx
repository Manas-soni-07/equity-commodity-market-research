"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Coins,
  Activity,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BarChart4,
  Layers,
  Compass,
} from "lucide-react";

interface ResearchSectionProps {
  onOpenReport: (category: string) => void;
}

export default function ResearchSection({ onOpenReport }: ResearchSectionProps) {
  const researchPillars = [
    {
      id: "equity",
      title: "EQUITY RESEARCH",
      tagline: "Stocks • Sectors • Market Structure",
      description:
        "Fundamental and technical research to understand stocks, sectors and market opportunities.",
      icon: TrendingUp,
      accentColor: "#d4af37",
      coverage: ["Nifty 50 & Bank Nifty", "Sectoral Leadership Scans", "Institutional Block Flows", "Options OI & Gamma Profile"],
      metrics: "Daily & Weekly Coverage",
    },
    {
      id: "commodity",
      title: "COMMODITY RESEARCH",
      tagline: "Bullion • Energy • Industrial Metals",
      description:
        "Research-driven insights across gold, silver, crude oil and other major commodities.",
      icon: Coins,
      accentColor: "#f3e5ab",
      coverage: ["MCX Gold & Silver Bullion", "WTI & MCX Crude Oil Bands", "Base Metals (Copper/Zinc)", "Global Macro Yield Correlates"],
      metrics: "Multi-Session Briefings",
    },
    {
      id: "technical",
      title: "TECHNICAL ANALYSIS",
      tagline: "Geometry • Levels • Momentum",
      description:
        "Identify trends, support, resistance, momentum and important market levels.",
      icon: Activity,
      accentColor: "#38bdf8",
      coverage: ["Harmonic Wave Geometry", "Multi-Timeframe EMA Shelves", "RSI & Volume Divergence", "Volatility Clusters (ATR)"],
      metrics: "High-Conviction Formations",
    },
  ];

  return (
    <section id="research" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-[#1e3a8a]/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1e3a8a]/20 border border-[#d4af37]/30 mb-3"
        >
          <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
            Institutional Research Framework
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4"
        >
          OUR MARKET <span className="gold-gradient-text">RESEARCH</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto"
        >
          Comprehensive research methodologies engineered to decode complex market dynamics across equities, commodities, and technical structures.
        </motion.p>
      </div>

      {/* 3 Major Premium Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {researchPillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="rounded-2xl bg-gradient-to-b from-[#0b1528] to-[#060d1d] border border-[#15243e] hover:border-[#d4af37]/60 p-6 sm:p-8 shadow-2xl transition-all duration-300 flex flex-col justify-between relative group overflow-hidden"
            >
              {/* Top luxury line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent group-hover:via-[#d4af37] transition-all duration-500" />

              <div>
                {/* Premium Icon Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#0e1b38] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] shadow-lg shadow-[#d4af37]/10 group-hover:scale-110 group-hover:border-[#d4af37] transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-slate-400 px-3 py-1 rounded-full bg-[#060d1d] border border-[#15243e]">
                    {pillar.metrics}
                  </span>
                </div>

                {/* Card Title & Tagline */}
                <h3 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-wide mb-2 group-hover:text-amber-100 transition-colors">
                  {pillar.title}
                </h3>
                <span className="text-xs font-mono font-bold text-[#d4af37] uppercase tracking-wider block mb-4">
                  {pillar.tagline}
                </span>

                {/* Subtitle Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                  {pillar.description}
                </p>

                {/* Key Research Deliverables */}
                <div className="space-y-2.5 pt-4 border-t border-[#15243e]/80 mb-6">
                  {pillar.coverage.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-slate-300 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenReport(pillar.title)}
                className="w-full py-3 px-4 rounded-xl bg-[#0e1b38]/80 hover:bg-[#d4af37] text-[#f3e5ab] hover:text-slate-950 font-bold text-xs uppercase tracking-wider font-mono border border-[#d4af37]/30 hover:border-[#d4af37] transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
              >
                <span>View Sample Research</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
