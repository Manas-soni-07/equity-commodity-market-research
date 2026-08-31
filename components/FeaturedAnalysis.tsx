"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { generateCandlestickHistory } from "@/lib/marketData";
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  Activity,
  BarChart2,
  Info,
  Sparkles,
} from "lucide-react";

const TradingViewChart = dynamic(() => import("./TradingViewChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function FeaturedAnalysis() {
  const [selectedAssetKey, setSelectedAssetKey] = useState<"nifty" | "banknifty" | "gold">("nifty");

  const marketObservations = {
    nifty: {
      name: "NIFTY 50",
      exchange: "NSE",
      currentLevel: "25,182.40",
      trend: "Bullish",
      support: "24,950 / 24,800",
      resistance: "25,350 / 25,500",
      momentum: "Strong (RSI 64.2)",
      marketView:
        "Index maintains structured higher-high price patterns above its 20-day moving average. Important demand cluster sits at 25,000.",
      price: 25182.4,
    },
    banknifty: {
      name: "BANK NIFTY",
      exchange: "NSE",
      currentLevel: "54,230.15",
      trend: "Bullish",
      support: "53,600 / 53,200",
      resistance: "54,650 / 55,000",
      momentum: "Constructive (RSI 61.8)",
      marketView:
        "Banking constituents are completing a consolidation breakout. Strong baseline support established near the 53,600 zone.",
      price: 54230.15,
    },
    gold: {
      name: "GOLD",
      exchange: "MCX",
      currentLevel: "₹75,420 / 10g",
      trend: "Bullish",
      support: "₹74,800 / ₹74,200",
      resistance: "₹76,100 / ₹76,800",
      momentum: "Positive (RSI 59.4)",
      marketView:
        "Precious metals continue to consolidate with an upward bias supported by central bank reserve allocations and global macro cues.",
      price: 75420.0,
    },
  };

  const current = marketObservations[selectedAssetKey];

  const chartData = useMemo(() => {
    return generateCandlestickHistory(current.price, "1D", "Bullish");
  }, [current.price]);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            TECHNICAL OBSERVATIONS
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
          WHAT IS HAPPENING IN <span className="gold-gradient-text">THE MARKET?</span>
        </h2>

        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
          Explore our latest observations across Indian equities, indices and commodities.
        </p>

        {/* Instrument Switcher Tabs */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {(["nifty", "banknifty", "gold"] as const).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedAssetKey(key)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold uppercase transition-all cursor-pointer ${
                selectedAssetKey === key
                  ? "bg-[#d4af37] text-slate-950 shadow-md shadow-[#d4af37]/20"
                  : "bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-[#d4af37]/40 shadow-xs"
              }`}
            >
              {marketObservations[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* Container with gold gradient border */}
      <motion.div
        key={selectedAssetKey}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xl relative overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Chart & Visual Breakdown (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-800 font-mono text-xs font-bold uppercase">
                  {current.exchange} RESEARCH
                </span>
                <span className="text-xs font-mono text-slate-500">{current.name} • DAILY STRUCTURE</span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-900">
                Level: <strong className="text-emerald-700">{current.currentLevel}</strong>
              </span>
            </div>

            {/* Interactive Technical Chart */}
            <div className="pt-2">
              <TradingViewChart
                data={chartData}
                chartType="candlestick"
                showVolume={true}
                showSma={true}
                height={320}
                currencySymbol="₹"
              />
            </div>

            {/* Quick Chart Annotations */}
            <div className="grid grid-cols-3 gap-3 text-[11px] font-mono">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Market Trend:</span>
                <span className="text-emerald-700 font-bold">{current.trend}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Momentum:</span>
                <span className="text-[#997c1f] font-bold">{current.momentum}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Primary Support:</span>
                <span className="text-blue-800 font-bold">{current.support.split("/")[0].trim()}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Current Market View & Key Levels (5 Cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
                  TECHNICAL BREAKDOWN
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-sans">{current.name}</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-mono font-bold">
                {current.trend.toUpperCase()}
              </span>
            </div>

            {/* Technical Parameters Matrix */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-slate-600 font-bold uppercase">MARKET TREND</span>
                <span className="text-emerald-700 font-bold px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-300">
                  {current.trend}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-slate-600 font-bold uppercase">CURRENT LEVEL</span>
                <span className="text-slate-900 font-bold">{current.currentLevel}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-slate-600 font-bold uppercase">SUPPORT</span>
                <span className="text-slate-900 font-bold">{current.support}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-slate-600 font-bold uppercase">RESISTANCE</span>
                <span className="text-[#997c1f] font-bold">{current.resistance}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-slate-600 font-bold uppercase">MOMENTUM</span>
                <span className="text-blue-800 font-bold">{current.momentum}</span>
              </div>
            </div>

            {/* Market View */}
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-[#d4af37]/40 text-xs font-sans text-slate-700 leading-relaxed space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 font-mono text-[11px]">
                <Info className="w-3.5 h-3.5 text-[#997c1f]" />
                <span>MARKET VIEW</span>
              </div>
              <p className="font-light">{current.marketView}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
