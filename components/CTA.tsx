"use client";

import React from "react";
import { motion } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { ShieldCheck, ArrowRight, Mail, Sparkles, Lock } from "lucide-react";

interface CTAProps {
  onOpenConsultation: () => void;
}

export default function CTA({ onOpenConsultation }: CTAProps) {
  return (
    <section className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Animated SVG Graph Line */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-30 z-0"
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M0 450 C 300 500, 500 280, 800 350 C 1100 420, 1250 150, 1440 180"
          stroke="url(#ctaGoldLine)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="ctaGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#d4af37" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f3e5ab" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-amber-50/40 border border-[#d4af37]/40 p-8 sm:p-14 lg:p-20 text-center max-w-5xl mx-auto shadow-2xl overflow-hidden"
      >
        {/* Glow center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#d4af37]/10 blur-3xl rounded-full pointer-events-none" />

        {/* Brand Crest */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            INSTITUTIONAL GRADE RESEARCH ACCESS
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
          READY TO UNDERSTAND <br />
          <span className="gold-gradient-text">THE MARKET BETTER?</span>
        </h2>

        {/* Subtext */}
        <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10 font-light">
          Access research, analysis and market intelligence designed to help you stay ahead of market movements.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-9 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 gold-glow-button flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-9 py-4 rounded-xl bg-white border-2 border-[#d4af37]/60 text-slate-900 font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-slate-50 hover:border-[#d4af37] hover:scale-105 flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95"
          >
            <Mail className="w-4 h-4 text-[#d4af37]" />
            <span>Contact Research Team</span>
          </button>
        </div>

        {/* Security & Risk Confidence Tag */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-8 border-t border-slate-200 text-xs font-mono text-slate-600">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            No Speculative Claims
          </span>
          <span className="flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-[#997c1f]" />
            Strict Data Confidentiality
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            Multi-Asset Analytical Framework
          </span>
        </div>
      </motion.div>
    </section>
  );
}
