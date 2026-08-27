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
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.path
          d="M-50 600 C 220 670, 400 520, 600 580 C 800 640, 950 450, 1200 470 C 1350 490, 1420 320, 1500 300"
          stroke="rgba(212, 175, 55, 0.15)"
          strokeWidth="1"
          strokeDasharray="6 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: "easeInOut", delay: 0.8 }}
        />
        <defs>
          <linearGradient id="heroGoldPath" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0b1b3d" stopOpacity="0" />
            <stop offset="25%" stopColor="#d4af37" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#f3e5ab" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.1" />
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
        {/* Prominent Scaled Brand Badge */}
        <motion.div variants={itemFadeUp} className="mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0b1528]/80 border border-[#d4af37]/40 shadow-xl shadow-[#d4af37]/10 backdrop-blur-xl group hover:border-[#d4af37] transition-all duration-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4af37]" />
            </span>
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] text-amber-200">
              INSTITUTIONAL MARKET RESEARCH & ANALYSIS
            </span>
          </div>
        </motion.div>

        {/* Large Prominent Hero Brand Emblem & Name */}
        <motion.div variants={itemFadeUp} className="mb-8 scale-105 sm:scale-110">
          <BrandLogo size="lg" showTagline={true} />
        </motion.div>

        {/* Animated Word-By-Word Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 max-w-4xl">
          {headingWords.map((word, index) => {
            const isGold = word === "BETTER" || word === "DECISIONS.";
            return (
              <motion.span
                key={index}
                variants={wordVariants}
                className={`inline-block mr-2.5 sm:mr-4 ${
                  isGold ? "gold-gradient-text drop-shadow-[0_4px_25px_rgba(212,175,55,0.35)]" : "text-white"
                }`}
              >
                {word}
              </motion.span>
            );
          })}
        </h1>

        {/* Subheading */}
        <motion.p
          variants={itemFadeUp}
          className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl leading-relaxed mb-10 font-light"
        >
          <span className="text-white font-medium">Equity & Commodity Market Research</span> delivers research-driven market analysis, technical insights and actionable market intelligence.
        </motion.p>

        {/* CTAs with Magnetic Hover & Shimmer Animation */}
        <motion.div
          variants={itemFadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full max-w-md"
        >
          <a
            href="#research"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 gold-glow-button flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Explore Market Research</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#091024]/90 border border-[#d4af37]/40 text-amber-200 font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-[#0e1b38] hover:border-[#d4af37] hover:scale-105 backdrop-blur-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            <span>Get Research Access</span>
          </button>
        </motion.div>

        {/* Floating Key Technical Value Pillars */}
        <motion.div
          variants={itemFadeUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full mt-14 pt-8 border-t border-[#15243e]/80"
        >
          <div className="p-3 sm:p-4 rounded-xl bg-[#060d1d]/80 border border-[#15243e] backdrop-blur-md text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <BarChart2 className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-200">Equity Indices</span>
            </div>
            <p className="text-[11px] text-slate-400">Nifty 50, Bank Nifty & Sectoral Scrips</p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#060d1d]/80 border border-[#15243e] backdrop-blur-md text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-200">MCX Bullion & Energy</span>
            </div>
            <p className="text-[11px] text-slate-400">Gold, Silver, Crude & Natural Gas</p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#060d1d]/80 border border-[#15243e] backdrop-blur-md text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-200">Price Action & Levels</span>
            </div>
            <p className="text-[11px] text-slate-400">Harmonics, Order Flow & Pivot Points</p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#060d1d]/80 border border-[#15243e] backdrop-blur-md text-left">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Layers className="w-4 h-4" />
              <span className="text-xs font-mono font-bold text-slate-200">Zero Noise</span>
            </div>
            <p className="text-[11px] text-slate-400">Pure Institutional Risk-Reward Focus</p>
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
