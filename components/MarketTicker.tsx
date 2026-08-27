"use client";

import React, { useEffect, useState } from "react";
import { INITIAL_ASSETS, MarketAsset } from "@/lib/marketData";
import { TrendingUp, TrendingDown, Radio } from "lucide-react";

export default function MarketTicker() {
  const [tickerAssets, setTickerAssets] = useState<MarketAsset[]>(INITIAL_ASSETS);

  // Subtle live price heartbeat animation
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerAssets((prev) =>
        prev.map((asset) => {
          const delta = (Math.random() - 0.49) * (asset.price * 0.0006);
          const newPrice = parseFloat((asset.price + delta).toFixed(2));
          const newChange = parseFloat((asset.change + delta).toFixed(2));
          const newChangePercent = parseFloat(((newChange / (asset.open || newPrice)) * 100).toFixed(2));
          return {
            ...asset,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Double list for infinite loop marquee
  const displayItems = [...tickerAssets, ...tickerAssets];

  return (
    <div className="relative w-full bg-[#050b18] border-y border-[#15243e] overflow-hidden py-3 select-none z-20">
      {/* Glow sides for seamless fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#050b18] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#050b18] to-transparent z-10 pointer-events-none" />

      {/* Floating Status Marker */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#091024] border border-[#d4af37]/30 text-[10px] font-mono text-[#d4af37] z-20 shadow-md">
        <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
        <span className="font-bold tracking-wider">LIVE TICKER</span>
      </div>

      {/* Marquee Track */}
      <div className="flex w-max animate-ticker hover:[animation-play-state:paused] md:pl-36">
        {displayItems.map((asset, index) => {
          const isPositive = asset.change >= 0;
          return (
            <div
              key={`${asset.id}-${index}`}
              className="flex items-center gap-2.5 px-6 border-r border-[#15243e]/80 text-xs font-mono"
            >
              <span className="text-slate-300 font-bold tracking-wider">{asset.symbol}</span>
              <span className="text-white font-medium">
                {asset.currency}
                {asset.price.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <div
                className={`flex items-center gap-0.5 font-bold ${
                  isPositive ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>
                  {isPositive ? "+" : ""}
                  {asset.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-ticker {
          animation: ticker 38s linear infinite;
        }
      `}</style>
    </div>
  );
}
