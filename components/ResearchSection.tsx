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
  FileText,
  LineChart,
} from "lucide-react";
import { SERVICES_LIST } from "@/lib/constants";

interface ResearchSectionProps {
  onOpenReport: (category: string) => void;
}

export default function ResearchSection({ onOpenReport }: ResearchSectionProps) {
  const serviceIcons = [TrendingUp, Activity, BarChart4, Coins, Compass, FileText];

  return (
    <section id="research" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-3 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            INDIAN FINANCIAL MARKETS
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          OUR MARKET <span className="gold-gradient-text">RESEARCH SERVICES</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto"
        >
          Research and analysis focused on Indian equities and commodity markets.
        </motion.p>
      </div>

      {/* 6 Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_LIST.map((service, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group overflow-hidden"
            >
              {/* Top luxury line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent group-hover:via-[#d4af37] transition-all duration-500" />

              <div>
                {/* Premium Icon Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-[#d4af37]/30 flex items-center justify-center text-[#997c1f] shadow-sm group-hover:scale-105 group-hover:border-[#d4af37] transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-[#997c1f] px-3 py-1 rounded-full bg-amber-50 border border-[#d4af37]/30">
                    {service.number}
                  </span>
                </div>

                {/* Card Title & Tagline */}
                <h3 className="text-xl font-bold font-sans text-slate-900 tracking-wide mb-2 group-hover:text-slate-950 transition-colors">
                  {service.title}
                </h3>
                <span className="text-[11px] font-mono font-bold text-[#997c1f] uppercase tracking-wider block mb-3">
                  {service.tagline}
                </span>

                {/* Subtitle Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                {/* Key Research Deliverables */}
                <div className="space-y-2 pt-4 border-t border-slate-100 mb-6">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenReport(service.title)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-[#d4af37] text-slate-800 hover:text-slate-950 font-bold text-xs uppercase tracking-wider font-mono border border-slate-200 hover:border-[#d4af37] transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer shadow-xs"
              >
                <span>Explore Details</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
