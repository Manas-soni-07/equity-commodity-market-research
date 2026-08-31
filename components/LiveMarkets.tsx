"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import {
  INITIAL_ASSETS,
  MarketAsset,
  generateCandlestickHistory,
} from "@/lib/marketData";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Layers,
  BarChart3,
  LineChart,
  ShieldAlert,
  Maximize2,
  Clock,
  Sparkles,
  Info,
} from "lucide-react";

// Dynamic import for Lightweight Charts to prevent SSR issues
const TradingViewChart = dynamic(() => import("./TradingViewChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center gap-3 shadow-sm">
      <div className="w-8 h-8 rounded-full border-2 border-[#d4af37] border-t-transparent animate-spin" />
      <span className="text-xs font-mono text-slate-500">Loading TradingView Terminal Engine...</span>
    </div>
  ),
});

export default function LiveMarkets() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedAssetId, setSelectedAssetId] = useState<string>("nifty50");
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "1Y">("1D");
  const [chartType, setChartType] = useState<"candlestick" | "area">("candlestick");
  const [showSma, setShowSma] = useState<boolean>(true);
  const [assets, setAssets] = useState<MarketAsset[]>(INITIAL_ASSETS);
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);

  // Filter assets by tab
  const filteredAssets = useMemo(() => {
    if (activeCategory === "All") return assets;
    return assets.filter((a) => a.category === activeCategory);
  }, [activeCategory, assets]);

  // Currently selected asset
  const selectedAsset = useMemo(() => {
    return assets.find((a) => a.id === selectedAssetId) || assets[0];
  }, [selectedAssetId, assets]);

  // Generate historical candlestick bars based on current asset and timeframe
  const chartData = useMemo(() => {
    return generateCandlestickHistory(selectedAsset.price, timeframe, selectedAsset.trend);
  }, [selectedAsset.price, timeframe, selectedAsset.trend]);

  // Real-time market tick simulation
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      setAssets((prev) =>
        prev.map((asset) => {
          // Subtle price oscillation (+/- 0.05% to 0.15%)
          const tickDelta = (Math.random() - 0.49) * (asset.price * 0.0008);
          const newPrice = parseFloat((asset.price + tickDelta).toFixed(2));
          const newChange = parseFloat((asset.change + tickDelta).toFixed(2));
          const newChangePercent = parseFloat(((newChange / (asset.open || newPrice)) * 100).toFixed(2));
          const newHigh = Math.max(asset.high, newPrice);
          const newLow = Math.min(asset.low, newPrice);

          return {
            ...asset,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
            high: newHigh,
            low: newLow,
          };
        })
      );
    }, 2400);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  const categories = ["All", "Indices", "Stocks", "Commodities", "Forex"];
  const timeframes: Array<"1D" | "1W" | "1M" | "1Y"> = ["1D", "1W", "1M", "1Y"];

  return (
    <section id="live-markets" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-4 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            Institutional Technical Engine
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          LIVE MARKET <span className="gold-gradient-text">INTELLIGENCE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 font-light"
        >
          Track market movements, trends and key levels in real time.
        </motion.p>
      </div>

      {/* Main Terminal Grid */}
      <div className="space-y-6">
        {/* Controls Toolbar: Asset Categories & Stream Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm backdrop-blur-md">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#d4af37] to-[#aa8218] text-slate-950 font-bold shadow-md shadow-[#d4af37]/20"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Real-time Stream Toggle & Integration Tag */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLiveStreaming(!isLiveStreaming)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
                isLiveStreaming
                  ? "bg-emerald-50 border-emerald-300 text-emerald-700 font-semibold"
                  : "bg-slate-100 border-slate-300 text-slate-600"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isLiveStreaming ? "bg-emerald-500 animate-ping" : "bg-slate-400"
                }`}
              />
              <span>{isLiveStreaming ? "SIMULATED LIVE TICKS" : "STATIC DEMO"}</span>
            </button>

            <span className="hidden sm:inline-flex text-[11px] font-mono text-slate-500 items-center gap-1">
              <Info className="w-3 h-3 text-[#d4af37]" />
              NSE / MCX / FX Ready
            </span>
          </div>
        </div>

        {/* Featured Chart Studio Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-xl relative overflow-hidden"
        >
          {/* Header of Active Asset */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[11px] font-mono text-blue-800 font-bold uppercase">
                  {selectedAsset.exchange} : {selectedAsset.symbol}
                </span>
                <span className="text-xs text-slate-600 font-sans">{selectedAsset.name}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase ${
                    selectedAsset.trend === "Bullish"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
                      : selectedAsset.trend === "Bearish"
                      ? "bg-rose-50 text-rose-700 border border-rose-300"
                      : "bg-amber-50 text-amber-800 border border-amber-300"
                  }`}
                >
                  {selectedAsset.trend}
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-4">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 tracking-tight">
                  {selectedAsset.currency}
                  {selectedAsset.price.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                  {selectedAsset.unit && (
                    <span className="text-sm font-normal text-slate-500 ml-1">{selectedAsset.unit}</span>
                  )}
                </span>

                <div
                  className={`flex items-center gap-1 text-sm sm:text-base font-bold font-mono ${
                    selectedAsset.change >= 0 ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {selectedAsset.change >= 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>
                    {selectedAsset.change >= 0 ? "+" : ""}
                    {selectedAsset.change.toFixed(2)} ({selectedAsset.change >= 0 ? "+" : ""}
                    {selectedAsset.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Chart Toolbar: Timeframe & Chart Style */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Timeframes */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                {timeframes.map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      timeframe === tf
                        ? "bg-[#d4af37] text-slate-950 shadow-sm"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              {/* Candlestick vs Area */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setChartType("candlestick")}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    chartType === "candlestick"
                      ? "bg-white text-[#997c1f] shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                  title="Candlestick View"
                >
                  <BarChart3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setChartType("area")}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    chartType === "area"
                      ? "bg-white text-[#997c1f] shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                  title="Area Line View"
                >
                  <LineChart className="w-4 h-4" />
                </button>
              </div>

              {/* SMA Toggle */}
              <button
                onClick={() => setShowSma(!showSma)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                  showSma
                    ? "bg-amber-50 border-[#d4af37] text-[#997c1f] font-semibold"
                    : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                SMA 20 {showSma ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* Interactive Chart Component */}
          <div className="my-6">
            <TradingViewChart
              data={chartData}
              chartType={chartType}
              showVolume={true}
              showSma={showSma}
              height={440}
              currencySymbol={selectedAsset.currency}
            />
          </div>

          {/* Key Levels & Structural Summary Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block mb-1">Day Range</span>
              <span className="text-slate-900 font-bold">
                {selectedAsset.currency}{selectedAsset.low.toFixed(2)} - {selectedAsset.currency}{selectedAsset.high.toFixed(2)}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block mb-1">Support Shelf</span>
              <span className="text-emerald-600 font-bold">{selectedAsset.support}</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block mb-1">Resistance Zone</span>
              <span className="text-rose-600 font-bold">{selectedAsset.resistance}</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block mb-1">Est. 24H Volume</span>
              <span className="text-[#997c1f] font-bold">{selectedAsset.volume}</span>
            </div>
          </div>
        </motion.div>

        {/* Multi-Asset Selector Cards Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#d4af37]" />
              Select Asset to Inspect
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              Showing {filteredAssets.length} Instruments
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAssets.map((asset) => {
              const isSelected = asset.id === selectedAssetId;
              const isPositive = asset.change >= 0;

              return (
                <motion.div
                  key={asset.id}
                  onClick={() => setSelectedAssetId(asset.id)}
                  whileHover={{ y: -4 }}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    isSelected
                      ? "bg-amber-50/50 border-2 border-[#d4af37] shadow-md"
                      : "bg-white border border-slate-200 hover:border-[#d4af37]/60 hover:shadow-md"
                  }`}
                >
                  {/* Subtle top accent */}
                  {isSelected && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218]" />
                  )}

                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-900 block">
                        {asset.symbol}
                      </span>
                      <span className="text-[11px] text-slate-500 truncate max-w-[140px] block">
                        {asset.name}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                        isPositive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {asset.changePercent.toFixed(2)}%
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between mt-3">
                    <span className="text-lg font-bold font-mono text-slate-900">
                      {asset.currency}
                      {asset.price.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      Vol: {asset.volume}
                    </span>
                  </div>

                  {/* Mini bottom status */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>{asset.exchange}</span>
                    <span
                      className={
                        asset.trend === "Bullish"
                          ? "text-emerald-600 font-semibold"
                          : asset.trend === "Bearish"
                          ? "text-rose-600 font-semibold"
                          : "text-amber-700 font-semibold"
                      }
                    >
                      {asset.trend}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
