"use client";

import React from "react";
import { motion } from "framer-motion";
import { WHY_CHOOSE_US_ITEMS } from "@/lib/constants";
import { Shield, Sparkles, CheckCircle, BarChart3 } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Headline & Institutional Statement (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1e3a8a]/20 border border-[#d4af37]/30"
          >
            <Shield className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
              Institutional Edge
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            RESEARCH BUILT AROUND <span className="gold-gradient-text">THE MARKET.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-sm sm:text-base leading-relaxed font-light"
          >
            We eliminate retail noise and speculative hype. Our research is architected on mathematical price geometry, multi-exchange liquidity patterns, and strict risk-first framework.
          </motion.p>

          <div className="p-4 rounded-xl bg-[#091024]/80 border border-[#15243e] space-y-2 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Multi-Timeframe Trend Invalidation Rules</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Zero Ambiguous Signals or Subjective Bias</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Strict Focus on Risk/Reward Asymmetry</span>
            </div>
          </div>
        </div>

        {/* Right 5 Staggered Numbered Cards (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {WHY_CHOOSE_US_ITEMS.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ x: 6 }}
              className="p-6 rounded-2xl bg-[#091024]/80 border border-[#15243e] hover:border-[#d4af37]/50 transition-all duration-300 flex items-start gap-6 group"
            >
              {/* Metallic Gold Number */}
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#d4af37]/60 group-hover:text-[#d4af37] transition-colors shrink-0">
                {item.number}
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold font-sans text-white group-hover:text-amber-100 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
