"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  className?: string;
  isLink?: boolean;
}

export default function BrandLogo({
  size = "md",
  showTagline = true,
  className = "",
  isLink = true,
}: BrandLogoProps) {
  const emblemSizes = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  const titleSizes = {
    sm: "text-xs tracking-wider",
    md: "text-sm sm:text-base tracking-[0.14em]",
    lg: "text-lg sm:text-xl tracking-[0.16em]",
    xl: "text-2xl sm:text-3xl tracking-[0.2em]",
  };

  const taglineSizes = {
    sm: "text-[8px] tracking-[0.2em]",
    md: "text-[9px] sm:text-[10px] tracking-[0.25em]",
    lg: "text-xs tracking-[0.3em]",
    xl: "text-sm tracking-[0.35em]",
  };

  const LogoContent = (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Metallic Gold Geometric Crest Emblem */}
      <div className={`relative ${emblemSizes[size]} shrink-0 flex items-center justify-center`}>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#d4af37]/20 rounded-xl blur-md group-hover:bg-[#d4af37]/40 transition-all duration-500 scale-90 group-hover:scale-110" />
        
        {/* Premium SVG Crest */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Metallic Gold Linear Gradient */}
            <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2CC" />
              <stop offset="30%" stopColor="#DFB235" />
              <stop offset="65%" stopColor="#AA8218" />
              <stop offset="100%" stopColor="#F5D061" />
            </linearGradient>

            {/* Dark Royal Shield Gradient */}
            <linearGradient id="shieldBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0E1B38" />
              <stop offset="50%" stopColor="#081023" />
              <stop offset="100%" stopColor="#030712" />
            </linearGradient>

            {/* Subtle Inner Glow */}
            <linearGradient id="innerShine" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Hexagonal Shield Background */}
          <polygon
            points="50,4 92,26 92,74 50,96 8,74 8,26"
            fill="url(#shieldBg)"
            stroke="url(#goldMetallic)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Inner Geometric Shield Accent */}
          <polygon
            points="50,11 85,29 85,71 50,89 15,71 15,29"
            fill="none"
            stroke="rgba(212, 175, 55, 0.3)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Bull & Bear / Market Geometry Lines */}
          {/* Ascending Bullish Trend Line */}
          <path
            d="M24 64 L42 46 L54 56 L76 32"
            stroke="url(#goldMetallic)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Candlestick Wicks & Bars */}
          <line x1="32" y1="52" x2="32" y2="60" stroke="#DFB235" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="30" y="54" width="4" height="4" fill="#DFB235" rx="0.5" />

          <line x1="48" y1="42" x2="48" y2="52" stroke="#FFF2CC" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="46" y="44" width="4" height="6" fill="#FFF2CC" rx="0.5" />

          <line x1="66" y1="30" x2="66" y2="44" stroke="#DFB235" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="64" y="32" width="4" height="8" fill="url(#goldMetallic)" rx="0.5" />

          {/* Arrow / Diamond Apex */}
          <polygon
            points="76,32 70,33 75,38"
            fill="url(#goldMetallic)"
          />

          {/* Stylized EC Monogram Monolith */}
          <path
            d="M50 20 L50 80"
            stroke="rgba(212, 175, 55, 0.15)"
            strokeWidth="1"
          />

          <circle cx="76" cy="32" r="2.5" fill="#FFF2CC" />
        </svg>
      </div>

      {/* Brand Text Typography */}
      <div className="flex flex-col justify-center">
        <span
          className={`font-bold font-sans ${titleSizes[size]} text-white uppercase tracking-wider group-hover:text-amber-100 transition-colors duration-300 leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`}
        >
          <span className="text-white">EQUITY & COMMODITY</span>{" "}
          <span className="text-[#d4af37] font-semibold">MARKET RESEARCH</span>
        </span>

        {showTagline && (
          <span
            className={`font-semibold uppercase ${taglineSizes[size]} text-amber-200/80 tracking-[0.25em] mt-0.5 flex items-center gap-1.5`}
          >
            <span>STRATEGY</span>
            <span className="text-[#d4af37] text-[7px]">•</span>
            <span>ANALYSIS</span>
            <span className="text-[#d4af37] text-[7px]">•</span>
            <span>INSIGHT</span>
          </span>
        )}
      </div>
    </div>
  );

  if (!isLink) {
    return LogoContent;
  }

  return (
    <Link href="#hero" className="inline-block focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 rounded-lg">
      {LogoContent}
    </Link>
  );
}
