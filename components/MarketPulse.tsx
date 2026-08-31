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
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-3 shadow-sm"
        >
          <Activity className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            INDIAN MARKET SNAPSHOT
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          MARKET <span className="gold-gradient-text">PULSE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base"
        >
          A quick view of what is happening across the Indian market.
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
          className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/50 transition-all duration-300 shadow-md hover:shadow-xl relative overflow-hidden group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                MARKET TREND
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 font-mono text-xs font-bold">
              {pulse.trend.status}
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Understand the broader direction of the market.
          </p>

          <div className="my-4">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs text-slate-600">Trend Conviction Index</span>
              <span className="text-2xl font-bold font-mono text-slate-900">
                <AnimatedCounter to={pulse.trend.strength} suffix="/100" duration={1.5} />
              </span>
            </div>

            {/* Custom Strength Meter Bar */}
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pulse.trend.strength}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#d4af37] to-emerald-500 rounded-full"
              />
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed font-sans mt-4 pt-3 border-t border-slate-100">
            {pulse.trend.description}
          </p>
        </motion.div>

        {/* 2. Market Breadth Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/50 transition-all duration-300 shadow-md hover:shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-300 flex items-center justify-center text-sky-600">
                <BarChart className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                MARKET BREADTH
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 font-mono text-xs font-bold">
              Ratio: <AnimatedCounter to={pulse.breadth.advanceDeclineRatio} decimals={2} suffix=":1" />
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Track advances, declines and overall participation.
          </p>

          <div className="grid grid-cols-2 gap-4 my-3">
            <div className="p-3 rounded-2xl bg-slate-50 border border-emerald-200">
              <span className="text-[11px] text-slate-500 block mb-0.5">Advances</span>
              <span className="text-xl font-bold font-mono text-emerald-600">
                +<AnimatedCounter to={pulse.breadth.advances} duration={1.6} />
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-rose-200">
              <span className="text-[11px] text-slate-500 block mb-0.5">Declines</span>
              <span className="text-xl font-bold font-mono text-rose-600">
                -<AnimatedCounter to={pulse.breadth.declines} duration={1.6} />
              </span>
            </div>
          </div>

          {/* Breadth Distribution Bar */}
          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span className="text-emerald-600 font-semibold">{advancePercent.toFixed(1)}% Advancing</span>
              <span className="text-rose-600 font-semibold">{declinePercent.toFixed(1)}% Declining</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 flex overflow-hidden">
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

        {/* 3. Volatility Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/50 transition-all duration-300 shadow-md hover:shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-300 flex items-center justify-center text-[#b89628]">
                <Gauge className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                VOLATILITY
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 font-mono text-xs font-bold">
              India VIX
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Monitor changing levels of market volatility.
          </p>

          <div className="flex items-baseline justify-between my-3">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900">
              <AnimatedCounter to={pulse.volatility.vixValue} decimals={2} duration={1.4} />
            </span>
            <span className="text-sm font-bold font-mono text-emerald-600 flex items-center gap-0.5">
              <ArrowDownRight className="w-4 h-4" />
              <AnimatedCounter to={pulse.volatility.vixPercent} decimals={2} suffix="%" />
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Volatility Regime:</span>
              <span className="text-emerald-700 font-semibold">{pulse.volatility.status} Volatility</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Market Environment:</span>
              <span className="text-[#997c1f] font-semibold">Orderly / Constructive</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Secondary Pulse Grid: TOP GAINERS, TOP LOSERS, 52-WEEK HIGHS & LOWS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Top Gainers */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-1 text-emerald-600">
            <ArrowUpRight className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              TOP GAINERS
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Stocks showing strong positive movement.
          </p>

          <div className="space-y-2.5">
            {pulse.topGainers.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-mono"
              >
                <div>
                  <span className="text-slate-900 font-bold block">{item.symbol}</span>
                  <span className="text-[10px] text-slate-500">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-700 block">₹{item.price.toFixed(2)}</span>
                  <span className="text-emerald-600 font-bold">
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
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-1 text-rose-600">
            <ArrowDownRight className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              TOP LOSERS
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Stocks experiencing significant declines.
          </p>

          <div className="space-y-2.5">
            {pulse.topLosers.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-mono"
              >
                <div>
                  <span className="text-slate-900 font-bold block">{item.symbol}</span>
                  <span className="text-[10px] text-slate-500">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-700 block">₹{item.price.toFixed(2)}</span>
                  <span className="text-rose-600 font-bold">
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
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-1 text-[#997c1f]">
              <Zap className="w-4 h-4" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                52-WEEK HIGHS & LOWS
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-4 font-light">
              Track stocks approaching important yearly price levels.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 my-auto">
            <div className="p-4 rounded-2xl bg-slate-50 border border-[#d4af37]/30 text-center">
              <span className="text-[11px] font-mono text-[#997c1f] block mb-1">52W Highs</span>
              <span className="text-3xl font-extrabold font-mono text-emerald-600">
                <AnimatedCounter to={pulse.highsLows52W.highsCount} duration={1.8} />
              </span>
              <span className="text-[10px] text-slate-500 block mt-1">Near Yearly High</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] font-mono text-slate-500 block mb-1">52W Lows</span>
              <span className="text-3xl font-extrabold font-mono text-rose-600">
                <AnimatedCounter to={pulse.highsLows52W.lowsCount} duration={1.8} />
              </span>
              <span className="text-[10px] text-slate-500 block mt-1">Near Yearly Low</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500 text-center">
            Stocks at 52-week highs outnumber lows by <span className="text-[#997c1f] font-bold">12.3 : 1</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
