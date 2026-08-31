"use client";

import React from "react";
import { motion } from "framer-motion";
import BrandLogo from "./BrandLogo";
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  BarChart2,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Layers,
  Activity,
} from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const headingWords = ["TURN", "MARKET", "DATA", "INTO", "BETTER", "DECISIONS."];

  // Container variants for staggered child reveals
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 35, rotateX: 30 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  const itemFadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden"
    >
      {/* Animated SVG Gold Market Trend Line across the hero */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40"
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M-50 550 C 200 620, 350 420, 550 480 C 750 540, 850 320, 1100 360 C 1300 400, 1380 220, 1500 180"
          stroke="url(#heroGoldPath)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.path
          d="M-50 600 C 220 670, 400 520, 600 580 C 800 640, 950 450, 1200 470 C 1350 490, 1420 320, 1500 300"
          stroke="rgba(212, 175, 55, 0.25)"
          strokeWidth="1"
          strokeDasharray="6 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: "easeInOut", delay: 0.8 }}
        />
        <defs>
          <linearGradient id="heroGoldPath" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.1" />
            <stop offset="25%" stopColor="#d4af37" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#b89628" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Hero Content Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center"
      >
        


        {/* Large Prominent Hero Brand Emblem & Name */}
     

        {/* Small trust badge */}
        <motion.div
          variants={itemFadeUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Equity • Indices • Commodities • Technical Analysis</span>
        </motion.div>

        {/* Animated Word-By-Word Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6 max-w-4xl">
          UNDERSTAND THE INDIAN MARKET. <br />
          <span className="gold-gradient-text drop-shadow-[0_4px_20px_rgba(212,175,55,0.25)]">
            MAKE INFORMED DECISIONS.
          </span>
        </h1>

        {/* Subheading */}
        <motion.p
          variants={itemFadeUp}
          className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl leading-relaxed mb-10 font-light"
        >
          <strong className="text-slate-900 font-semibold">Equity & Commodity Market Research</strong> provides research-based market analysis across Indian equities, indices and commodities, helping investors and traders understand market trends, technical levels and important market developments.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemFadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full max-w-md"
        >
          <a
            href="#research"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 gold-glow-button flex items-center justify-center gap-2 group cursor-pointer shadow-md active:scale-95"
          >
            <span>Explore Our Research</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white border-2 border-[#d4af37]/60 text-slate-900 font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-slate-50 hover:border-[#d4af37] hover:scale-105 shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            <span>Contact Research Team</span>
          </button>
        </motion.div>

        {/* Key Market Coverage Pillars */}
        <motion.div
          variants={itemFadeUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full mt-14 pt-8 border-t border-slate-200"
        >
          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#d4af37]/50 transition-all text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <BarChart2 className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-900">Indian Indices</span>
            </div>
            <p className="text-[11px] text-slate-600">NIFTY 50, SENSEX & BANK NIFTY</p>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#d4af37]/50 transition-all text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-900">Equity Research</span>
            </div>
            <p className="text-[11px] text-slate-600">Large-Cap, Mid-Cap & Sector Trends</p>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#d4af37]/50 transition-all text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-900">Commodity Research</span>
            </div>
            <p className="text-[11px] text-slate-600">Gold, Silver & Crude Oil</p>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#d4af37]/50 transition-all text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-900">Technical Analysis</span>
            </div>
            <p className="text-[11px] text-slate-600">Support, Resistance & Price Action</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Down Scroll Indicator */}
      <motion.a
        href="#live-markets"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 1.5,
          delay: 1.5,
        }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-400 hover:text-[#d4af37] transition-colors p-2 z-10 cursor-pointer"
        aria-label="Scroll to live markets"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.a>
    </section>
  );
}
