"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { generateCandlestickHistory } from "@/lib/marketData";
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  Activity,
  BarChart2,
  Lock,
  ArrowUpRight,
  Info,
} from "lucide-react";

const TradingViewChart = dynamic(() => import("./TradingViewChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] rounded-xl bg-[#060d1d] flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function FeaturedAnalysis() {
  const chartData = useMemo(() => {
    return generateCandlestickHistory(25182.40, "1D", "Bullish");
  }, []);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Container with gold gradient border */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl bg-gradient-to-br from-[#091024] via-[#0b1528] to-[#040814] border border-[#d4af37]/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl"
      >
        {/* Subtle background flare */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Chart & Visual Breakdown (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-md bg-[#1e3a8a]/30 border border-[#1e3a8a] text-sky-300 font-mono text-xs font-bold uppercase">
                INSTITUTIONAL STRATEGY DESK
              </span>
              <span className="text-xs font-mono text-slate-400">NIFTY 50 • 15M DYNAMICS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              WHAT IS THE MARKET <span className="gold-gradient-text">TELLING US?</span>
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              Price action continues to respect ascending channel boundaries with sustained institutional accumulation on shallow intraday pullbacks.
            </p>

            {/* Large Interactive Technical Chart */}
            <div className="pt-2">
              <TradingViewChart
                data={chartData}
                chartType="candlestick"
                showVolume={true}
                showSma={true}
                height={340}
                currencySymbol="₹"
              />
            </div>

            {/* Quick Chart Annotations */}
            <div className="grid grid-cols-3 gap-3 text-[11px] font-mono">
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block">Current Channel:</span>
                <span className="text-emerald-400 font-bold">Ascending Expansion</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block">EMA Confluence:</span>
                <span className="text-amber-200 font-bold">20 & 50 Bullish Alignment</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block">Derivatives Max Pain:</span>
                <span className="text-sky-300 font-bold">25,100 Strike</span>
              </div>
            </div>
          </div>

          {/* Right Column: Current Market View & Progress Indicators (5 Cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#060d1d]/90 border border-[#15243e] p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#15243e]">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  Macro State Engine
                </span>
                <h3 className="text-lg font-bold text-white font-sans">Current Market View</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold">
                HIGH CONVICTION
              </span>
            </div>

            {/* Technical Parameters Matrix */}
            <div className="space-y-4 font-mono text-xs">
              {/* 1. Trend */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b1528] border border-[#15243e]">
                <span className="text-slate-300 font-bold uppercase">TREND</span>
                <span className="text-emerald-400 font-extrabold text-sm px-2.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30">
                  Bullish
                </span>
              </div>

              {/* 2. Support */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b1528] border border-[#15243e]">
                <span className="text-slate-300 font-bold uppercase">SUPPORT</span>
                <span className="text-white font-bold text-sm">24,950 / 24,800</span>
              </div>

              {/* 3. Resistance */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b1528] border border-[#15243e]">
                <span className="text-slate-300 font-bold uppercase">RESISTANCE</span>
                <span className="text-[#d4af37] font-bold text-sm">25,380 / 25,600</span>
              </div>

              {/* 4. Momentum Indicator with Animated Progress */}
              <div className="p-3.5 rounded-xl bg-[#0b1528] border border-[#15243e] space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 font-bold uppercase">MOMENTUM (RSI 64.2)</span>
                  <span className="text-emerald-400 font-bold">Strong</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "82%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#d4af37] to-emerald-400"
                  />
                </div>
              </div>

              {/* 5. Volatility Indicator with Animated Progress */}
              <div className="p-3.5 rounded-xl bg-[#0b1528] border border-[#15243e] space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 font-bold uppercase">VOLATILITY (ATR 142)</span>
                  <span className="text-sky-300 font-bold">Moderate</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "45%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-sky-400"
                  />
                </div>
              </div>
            </div>

            {/* Institutional Rationale Note */}
            <div className="p-3.5 rounded-xl bg-[#1e3a8a]/10 border border-[#1e3a8a]/40 text-xs font-sans text-slate-300 leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <span>
                <strong>Research Takeaway:</strong> Maintain buy-on-support bias with trailing invalidation stops pegged below the 24,800 cluster.
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
