"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import {
  Database,
  Cpu,
  Lightbulb,
  FileText,
  Compass,
  ArrowDown,
  Sparkles,
  GitBranch,
} from "lucide-react";

export default function Process() {
  const iconsMap: Record<string, any> = {
    Database,
    Cpu,
    Lightbulb,
    FileText,
    Compass,
  };

  return (
    <section id="process" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-3 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            HOW OUR RESEARCH WORKS
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          FROM MARKET DATA <span className="gold-gradient-text">TO MARKET INSIGHT</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-light"
        >
          A disciplined 5-step research process converting market observations into structured insights.
        </motion.p>
      </div>

      {/* Desktop Horizontal Process / Mobile Vertical Flow */}
      <div className="relative">
        {/* Continuous background connecting line for desktop */}
        <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-[#d4af37]/10 via-[#d4af37]/40 to-[#d4af37]/10 -translate-y-12 z-0" />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
          {PROCESS_STEPS.map((item, index) => {
            const Icon = iconsMap[item.icon] || Database;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 transition-all duration-300 flex flex-col justify-between group shadow-md hover:shadow-xl"
              >
                <div>
                  {/* Step Header with glowing node */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-[#d4af37]/30 flex items-center justify-center text-[#997c1f] group-hover:border-[#d4af37] group-hover:scale-110 transition-all duration-300 shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-extrabold font-mono text-[#d4af37] group-hover:scale-105 transition-transform">
                      {item.step}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-base font-bold font-mono text-slate-900 tracking-wider uppercase mb-1">
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#997c1f] block mb-3">
                    {item.subtitle}
                  </span>

                  {/* Description */}
                  <p className="text-slate-600 text-xs leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Mobile downward connector */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="lg:hidden flex justify-center pt-4 text-[#d4af37]">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
