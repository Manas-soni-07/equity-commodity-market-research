"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import {
  INITIAL_ASSETS,
  MarketAsset,
  REALTIME_SIGNALS,
  TerminalSignal,
  generateCandlestickHistory,
} from "@/lib/marketData";
import {
  Terminal,
  Activity,
  Radio,
  Bell,
  Search,
  SlidersHorizontal,
  TrendingUp,
  TrendingDown,
  Layers,
  Shield,
  ArrowRight,
  Maximize2,
  RefreshCw,
  Clock,
  Sparkles,
  BarChart2,
} from "lucide-react";

const TradingViewChart = dynamic(() => import("./TradingViewChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] bg-[#060d1d] flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function MarketTerminal() {
  const [terminalTab, setTerminalTab] = useState<"SIGNALS" | "WATCHLIST" | "ORDER_DEPTH" | "SCANNER">("SIGNALS");
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset>(INITIAL_ASSETS[0]);
  const [signals, setSignals] = useState<TerminalSignal[]>(REALTIME_SIGNALS);
  const [activeSignal, setActiveSignal] = useState<TerminalSignal>(REALTIME_SIGNALS[0]);
  const [searchFilter, setSearchFilter] = useState("");
  const [terminalTime, setTerminalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTerminalTime(d.toLocaleTimeString("en-US", { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const chartData = useMemo(() => {
    return generateCandlestickHistory(selectedAsset.price, "1D", selectedAsset.trend);
  }, [selectedAsset]);

  const filteredAssets = INITIAL_ASSETS.filter((a) =>
    a.symbol.toLowerCase().includes(searchFilter.toLowerCase()) ||
    a.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <section id="terminal" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header: MARKETS WE COVER */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-3 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            COVERAGE SPECTRUM
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          MARKETS <span className="gold-gradient-text">WE COVER</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-light"
        >
          Focused coverage across India&apos;s major equity indices, stocks and commodity markets.
        </motion.p>
      </div>

      {/* 3 Visual Coverage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Card 1: INDIAN INDICES */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#d4af37]/50 transition-all">
          <div className="flex items-center gap-2.5 mb-3 text-[#997c1f]">
            <BarChart2 className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 font-sans">INDIAN INDICES</h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Key benchmark and sectoral indices tracked for trend and levels.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
              "NIFTY 50",
              "SENSEX",
              "BANK NIFTY",
              "NIFTY IT",
              "NIFTY AUTO",
              "NIFTY PHARMA",
              "NIFTY FMCG",
              "NIFTY METAL",
              "NIFTY REALTY",
            ].map((idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-[11px] font-mono font-semibold"
              >
                {idx}
              </span>
            ))}
          </div>
        </div>

        {/* Card 2: EQUITY MARKETS */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#d4af37]/50 transition-all">
          <div className="flex items-center gap-2.5 mb-3 text-emerald-600">
            <TrendingUp className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 font-sans">EQUITY MARKETS</h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Structured analysis across Indian listed corporate segments.
          </p>
          <div className="space-y-2">
            {[
              "Indian listed stocks",
              "Large-cap companies",
              "Mid-cap companies",
              "Sector-wise market analysis",
            ].map((eq) => (
              <div
                key={eq}
                className="flex items-center gap-2 text-xs font-mono text-slate-700 p-2 rounded-xl bg-slate-50 border border-slate-100"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{eq}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: COMMODITIES */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#d4af37]/50 transition-all">
          <div className="flex items-center gap-2.5 mb-3 text-[#997c1f]">
            <Layers className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 font-sans">COMMODITIES</h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-light">
            Commodities analyzed for price action and technical levels.
          </p>
          <div className="space-y-2">
            {[
              "GOLD",
              "SILVER",
              "CRUDE OIL",
              "Other actively tracked commodities",
            ].map((comm) => (
              <div
                key={comm}
                className="flex items-center gap-2 text-xs font-mono text-slate-700 p-2 rounded-xl bg-slate-50 border border-slate-100"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                <span className="font-semibold">{comm}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Main Window Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
      >
        {/* Terminal Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-slate-100 border-b border-slate-200">
          {/* Left: Window Dots & Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="h-4 w-px bg-slate-300" />
            <span className="text-xs font-mono font-bold text-[#997c1f] tracking-wider flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              ECMR TERMINAL v4.2 [PRO]
            </span>
          </div>

          {/* Center Tabs */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
            {(["SIGNALS", "WATCHLIST", "ORDER_DEPTH", "SCANNER"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setTerminalTab(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  terminalTab === tab
                    ? "bg-[#d4af37] text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {tab.replace("_", " ")}
              </button>
            ))}
          </div>

          {/* Right Status */}
          <div className="flex items-center gap-3 text-xs font-mono text-slate-600">
            <div className="flex items-center gap-1 text-emerald-600 font-bold">
              <Radio className="w-3 h-3 animate-pulse" />
              <span>ONLINE</span>
            </div>
            <span className="text-slate-800">{terminalTime} IST</span>
          </div>
        </div>

        {/* Terminal Interior Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Column: Watchlist & Search (4 Cols) */}
          <div className="lg:col-span-4 border-r border-slate-200 bg-slate-50/80 p-4 space-y-4">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search symbol / market..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            {/* Watchlist Scroller */}
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredAssets.map((asset) => {
                const isSelected = asset.id === selectedAsset.id;
                const isPositive = asset.change >= 0;
                return (
                  <div
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset)}
                    className={`p-3 rounded-xl text-xs font-mono cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? "bg-amber-50/70 border-2 border-[#d4af37] text-slate-900 shadow-xs"
                        : "bg-white border border-slate-200 hover:border-[#d4af37]/50 text-slate-700"
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-2 text-slate-900">
                        <span>{asset.symbol}</span>
                        <span className="text-[10px] text-slate-500 font-normal">
                          {asset.exchange}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 truncate max-w-[120px] block">
                        {asset.name}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-slate-900 block">
                        {asset.currency}{asset.price.toFixed(2)}
                      </span>
                      <span
                        className={`text-[11px] font-bold ${
                          isPositive ? "text-emerald-600" : "text-rose-600"
                        }`}
                      >
                        {isPositive ? "+" : ""}{asset.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Terminal Fast Stats */}
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-[11px] font-mono space-y-1.5">
              <div className="flex justify-between text-slate-500">
                <span>Active Instrument:</span>
                <span className="text-slate-900 font-bold">{selectedAsset.symbol}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Trend Bias:</span>
                <span className="text-emerald-600 font-bold">{selectedAsset.trend}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>24H Liquidity:</span>
                <span className="text-[#997c1f] font-bold">{selectedAsset.volume}</span>
              </div>
            </div>
          </div>

          {/* Right Main Column: Chart + Dynamic Sub-panels (8 Cols) */}
          <div className="lg:col-span-8 p-4 space-y-4 bg-white">
            {/* Live Mini Chart */}
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <TradingViewChart
                data={chartData}
                chartType="candlestick"
                showVolume={true}
                showSma={true}
                height={280}
                currencySymbol={selectedAsset.currency}
              />
            </div>

            {/* Dynamic Panel Content Based on Selected Tab */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              {terminalTab === "SIGNALS" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs font-mono">
                    <span className="text-[#997c1f] font-bold flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5" />
                      LIVE ACTIONABLE RESEARCH SIGNALS
                    </span>
                    <span className="text-slate-500">5 High-Conviction Setups</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {signals.map((sig) => (
                      <div
                        key={sig.id}
                        onClick={() => setActiveSignal(sig)}
                        className={`p-3.5 rounded-xl border text-xs font-mono cursor-pointer transition-all ${
                          activeSignal.id === sig.id
                            ? "bg-amber-50/70 border-[#d4af37] shadow-xs"
                            : "bg-white border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-slate-900">{sig.symbol}</span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">
                            {sig.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 font-sans line-clamp-2 mb-2">
                          {sig.rationale}
                        </p>
                        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-100">
                          <span>Target: <strong className="text-emerald-700">{sig.target}</strong></span>
                          <span>SL: <strong className="text-rose-600">{sig.stopLoss}</strong></span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {terminalTab === "ORDER_DEPTH" && (
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-blue-800 font-bold">ESTIMATED INSTITUTIONAL ORDER DEPTH</span>
                    <span className="text-slate-500">{selectedAsset.symbol}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Bids */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-600 font-bold border-b border-slate-200 pb-1">
                        <span>Bid Price</span>
                        <span>Orders (Lots)</span>
                      </div>
                      <div className="flex justify-between text-emerald-700"><span>{(selectedAsset.price * 0.999).toFixed(2)}</span><span>14,200</span></div>
                      <div className="flex justify-between text-emerald-700"><span>{(selectedAsset.price * 0.997).toFixed(2)}</span><span>28,500</span></div>
                      <div className="flex justify-between text-emerald-700"><span>{(selectedAsset.price * 0.995).toFixed(2)}</span><span>45,100</span></div>
                    </div>
                    {/* Asks */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-600 font-bold border-b border-slate-200 pb-1">
                        <span>Ask Price</span>
                        <span>Orders (Lots)</span>
                      </div>
                      <div className="flex justify-between text-rose-600"><span>{(selectedAsset.price * 1.001).toFixed(2)}</span><span>11,800</span></div>
                      <div className="flex justify-between text-rose-600"><span>{(selectedAsset.price * 1.003).toFixed(2)}</span><span>19,400</span></div>
                      <div className="flex justify-between text-rose-600"><span>{(selectedAsset.price * 1.005).toFixed(2)}</span><span>38,200</span></div>
                    </div>
                  </div>
                </div>
              )}

              {terminalTab === "SCANNER" && (
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-[#997c1f] font-bold">MULTI-TIMEFRAME SCANNER RADAR</span>
                    <span className="text-slate-500">Real-time Filter</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                      <span className="text-slate-500 block mb-0.5">RSI 14 (&gt;60)</span>
                      <span className="text-emerald-700 font-bold">24 Scrips Bullish</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#d4af37]/30">
                      <span className="text-slate-500 block mb-0.5">Volume 2.5x</span>
                      <span className="text-[#997c1f] font-bold">8 Breakouts</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-blue-200">
                      <span className="text-slate-500 block mb-0.5">EMA 20/50 Cross</span>
                      <span className="text-blue-800 font-bold">12 Active Setups</span>
                    </div>
                  </div>
                </div>
              )}

              {terminalTab === "WATCHLIST" && (
                <div className="text-xs font-mono text-slate-700 space-y-2">
                  <span className="text-slate-900 font-bold block">Selected Scrip Overview: {selectedAsset.name}</span>
                  <p className="text-slate-600 text-xs font-sans">{selectedAsset.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
