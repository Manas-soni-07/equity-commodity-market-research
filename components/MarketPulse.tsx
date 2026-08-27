"use client";

import React from "react";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { MARKET_PULSE_SNAPSHOT } from "@/lib/marketData";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Gauge,
  BarChart,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function MarketPulse() {
  const pulse = MARKET_PULSE_SNAPSHOT;
  const totalStocks = pulse.breadth.advances + pulse.breadth.declines + pulse.breadth.unchanged;
  const advancePercent = (pulse.breadth.advances / totalStocks) * 100;
  const declinePercent = (pulse.breadth.declines / totalStocks) * 100;

  return (
    <section id="market-pulse" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1e3a8a]/20 border border-[#d4af37]/30 mb-3"
        >
          <Activity className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
            Real-Time Breadth & Sentiment
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4"
        >
          MARKET <span className="gold-gradient-text">PULSE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-300 text-sm sm:text-base"
        >
          Aggregated institutional sentiment, advance-decline ratios, and systemic volatility measures.
        </motion.p>
      </div>

      {/* Primary Pulse Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. Market Trend Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-2xl bg-[#091024]/85 border border-[#15243e] hover:border-[#d4af37]/40 transition-all duration-300 shadow-xl relative overflow-hidden group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                Market Structure
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
              {pulse.trend.status}
            </span>
          </div>

          <div className="my-5">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs text-slate-400">Bullish Conviction Score</span>
              <span className="text-2xl font-bold font-mono text-white">
                <AnimatedCounter to={pulse.trend.strength} suffix="/100" duration={1.5} />
              </span>
            </div>

            {/* Custom Strength Meter Bar */}
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pulse.trend.strength}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#d4af37] to-emerald-400 rounded-full"
              />
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed font-sans mt-4 pt-3 border-t border-[#15243e]">
            {pulse.trend.description}
          </p>
        </motion.div>

        {/* 2. Market Breadth Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-2xl bg-[#091024]/85 border border-[#15243e] hover:border-[#d4af37]/40 transition-all duration-300 shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sky-950/60 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <BarChart className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                Market Breadth
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#1e3a8a]/40 border border-[#1e3a8a] text-sky-300 font-mono text-xs font-bold">
              Ratio: <AnimatedCounter to={pulse.breadth.advanceDeclineRatio} decimals={2} suffix=":1" />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 my-4">
            <div className="p-3 rounded-xl bg-[#060d1d] border border-emerald-500/20">
              <span className="text-[11px] text-slate-400 block mb-0.5">Advances</span>
              <span className="text-xl font-bold font-mono text-emerald-400">
                +<AnimatedCounter to={pulse.breadth.advances} duration={1.6} />
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#060d1d] border border-rose-500/20">
              <span className="text-[11px] text-slate-400 block mb-0.5">Declines</span>
              <span className="text-xl font-bold font-mono text-rose-400">
                -<AnimatedCounter to={pulse.breadth.declines} duration={1.6} />
              </span>
            </div>
          </div>

          {/* Breadth Distribution Bar */}
          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span className="text-emerald-400">{advancePercent.toFixed(1)}% Advancing</span>
              <span className="text-rose-400">{declinePercent.toFixed(1)}% Declining</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 flex overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${advancePercent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="bg-emerald-500 h-full"
              />
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${declinePercent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="bg-rose-500 h-full"
              />
            </div>
          </div>
        </motion.div>

        {/* 3. Volatility (India VIX) Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-2xl bg-[#091024]/85 border border-[#15243e] hover:border-[#d4af37]/40 transition-all duration-300 shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Gauge className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                Volatility Index (VIX)
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
              {pulse.volatility.status} Volatility
            </span>
          </div>

          <div className="flex items-baseline justify-between my-4">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
              <AnimatedCounter to={pulse.volatility.vixValue} decimals={2} duration={1.4} />
            </span>
            <span className="text-sm font-bold font-mono text-emerald-400 flex items-center gap-0.5">
              <ArrowDownRight className="w-4 h-4" />
              <AnimatedCounter to={pulse.volatility.vixPercent} decimals={2} suffix="%" />
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#060d1d] border border-[#15243e] text-xs font-mono text-slate-300 space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-400">Implied Volatility Regime:</span>
              <span className="text-emerald-400 font-semibold">Subdued / Constructive</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Options Pricing Environment:</span>
              <span className="text-amber-200 font-semibold">Favorable For Momentum</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Secondary Pulse Grid: Top Gainers, Losers, 52W Highs/Lows */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Top Gainers */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-5 rounded-2xl bg-[#091024]/80 border border-[#15243e]"
        >
          <div className="flex items-center gap-2 mb-4 text-emerald-400">
            <ArrowUpRight className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Top Market Gainers
            </h3>
          </div>

          <div className="space-y-2.5">
            {pulse.topGainers.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e] text-xs font-mono"
              >
                <div>
                  <span className="text-white font-bold block">{item.symbol}</span>
                  <span className="text-[10px] text-slate-400">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-300 block">₹{item.price.toFixed(2)}</span>
                  <span className="text-emerald-400 font-bold">
                    +<AnimatedCounter to={item.changePercent} decimals={2} suffix="%" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Losers */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl bg-[#091024]/80 border border-[#15243e]"
        >
          <div className="flex items-center gap-2 mb-4 text-rose-400">
            <ArrowDownRight className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Top Market Losers
            </h3>
          </div>

          <div className="space-y-2.5">
            {pulse.topLosers.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e] text-xs font-mono"
              >
                <div>
                  <span className="text-white font-bold block">{item.symbol}</span>
                  <span className="text-[10px] text-slate-400">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-300 block">₹{item.price.toFixed(2)}</span>
                  <span className="text-rose-400 font-bold">
                    <AnimatedCounter to={item.changePercent} decimals={2} suffix="%" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 52-Week Highs & Lows Metric */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-2xl bg-[#091024]/80 border border-[#15243e] flex flex-col justify-between"
        >
          <div className="flex items-center gap-2 mb-4 text-[#d4af37]">
            <Zap className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              52-Week Structural Extremes
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 my-auto">
            <div className="p-4 rounded-xl bg-[#060d1d] border border-[#d4af37]/20 text-center">
              <span className="text-[11px] font-mono text-amber-200 block mb-1">52W Highs</span>
              <span className="text-3xl font-extrabold font-mono text-emerald-400">
                <AnimatedCounter to={pulse.highsLows52W.highsCount} duration={1.8} />
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Scrips Scaling Peaks</span>
            </div>

            <div className="p-4 rounded-xl bg-[#060d1d] border border-[#15243e] text-center">
              <span className="text-[11px] font-mono text-slate-400 block mb-1">52W Lows</span>
              <span className="text-3xl font-extrabold font-mono text-rose-400">
                <AnimatedCounter to={pulse.highsLows52W.lowsCount} duration={1.8} />
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Scrips At Year Lows</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#15243e] text-[11px] font-mono text-slate-400 text-center">
            New highs outnumber lows by <span className="text-[#d4af37] font-bold">12.3 : 1</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
