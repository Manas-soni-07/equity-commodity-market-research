"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  showTagline?: boolean;
  showText?: boolean;
  className?: string;
  isLink?: boolean;
  variant?: "image-full" | "emblem-with-text" | "image-only";
  theme?: "light" | "dark";
}

export default function BrandLogo({
  size = "md",
  showTagline = true,
  showText = true,
  className = "",
  isLink = true,
  variant = "emblem-with-text",
  theme = "light",
}: BrandLogoProps) {
  // Dimensions for the brandlogo.png image
  const imageDimensions = {
    sm: { width: 36, height: 36, class: "w-9 h-9" },
    md: { width: 48, height: 48, class: "w-12 h-12" },
    lg: { width: 72, height: 72, class: "w-18 h-18" },
    xl: { width: 96, height: 96, class: "w-24 h-24" },
    hero: { width: 380, height: 214, class: "w-72 sm:w-96 h-auto" },
  };

  const titleSizes = {
    sm: "text-xs tracking-wider",
    md: "text-xs sm:text-sm tracking-[0.14em]",
    lg: "text-base sm:text-lg tracking-[0.16em]",
    xl: "text-xl sm:text-2xl tracking-[0.18em]",
    hero: "text-2xl sm:text-3xl tracking-[0.2em]",
  };

  const taglineSizes = {
    sm: "text-[8px] tracking-[0.2em]",
    md: "text-[8.5px] sm:text-[9.5px] tracking-[0.25em]",
    lg: "text-[10px] sm:text-xs tracking-[0.28em]",
    xl: "text-xs sm:text-sm tracking-[0.3em]",
    hero: "text-sm tracking-[0.35em]",
  };

  // If hero / image-full variant is requested
  if (variant === "image-full" || size === "hero") {
    const FullImageContent = (
      <div className={`relative flex flex-col items-center justify-center group ${className}`}>
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-[#d4af37]/20 rounded-2xl blur-xl scale-95 group-hover:scale-105 transition-all duration-500 pointer-events-none" />
        
        {/* Official Brand Logo */}
        <div className="relative z-10 overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-white p-2 sm:p-3 shadow-xl group-hover:border-[#d4af37] transition-all duration-300">
          <Image
            src="/logo/brandlogo.png"
            alt="Equity & Commodity Market Research - Strategy Analysis Insight"
            width={480}
            height={270}
            priority
            className="w-full max-w-sm sm:max-w-md md:max-w-lg h-auto object-contain rounded-xl drop-shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
          />
        </div>
      </div>
    );

    if (!isLink) return FullImageContent;

    return (
      <Link href="/" className="inline-block focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 rounded-2xl">
        {FullImageContent}
      </Link>
    );
  }

  // If image-only (for compact badges or icons)
  if (variant === "image-only" || !showText) {
    const ImageOnlyContent = (
      <div className={`relative ${imageDimensions[size].class} shrink-0 group ${className}`}>
        <div className="absolute inset-0 bg-[#d4af37]/25 rounded-xl blur-md group-hover:bg-[#d4af37]/45 transition-all duration-300" />
        <div className="relative z-10 w-full h-full rounded-xl overflow-hidden border border-[#d4af37]/40 bg-[#0a192f] flex items-center justify-center p-0.5 shadow-md">
          <Image
            src="/logo/brandlogo.png"
            alt="Logo"
            width={imageDimensions[size].width}
            height={imageDimensions[size].height}
            priority
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    );

    if (!isLink) return ImageOnlyContent;

    return (
      <Link href="/" className="inline-block focus:outline-none">
        {ImageOnlyContent}
      </Link>
    );
  }

  // Default: Emblem with High-Resolution Brand Typography
  const isDarkTheme = theme === "dark";

  const LogoContent = (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Official Brand Logo Icon container with gold glow */}
      <div className={`relative ${imageDimensions[size].class} shrink-0 flex items-center justify-center`}>
        {/* Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#d4af37]/40 to-[#c59b27]/30 rounded-xl blur-sm group-hover:from-[#d4af37]/60 group-hover:to-[#c59b27]/50 transition-all duration-300 opacity-80" />

        {/* Logo Image in Framed Luxury Badge */}
        <div className="relative z-10 w-full h-full rounded-xl overflow-hidden border border-[#d4af37]/50 bg-gradient-to-b from-[#0a192f] to-[#040814] flex items-center justify-center p-1 shadow-md shadow-slate-950/20 group-hover:border-[#d4af37] transition-all duration-300">
          <Image
            src="/logo/brandlogo.png"
            alt="Equity & Commodity Market Research"
            width={imageDimensions[size].width * 2}
            height={imageDimensions[size].height * 2}
            priority
            className="w-full h-full object-contain scale-110 drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
          />
        </div>
      </div>

      {/* Brand Name Typography */}
      <div className="flex flex-col justify-center">
        <span
          className={`font-extrabold font-sans ${titleSizes[size]} uppercase tracking-wider transition-colors duration-300 leading-tight ${
            isDarkTheme ? "text-white group-hover:text-amber-100" : "text-[#0a192f] group-hover:text-slate-950"
          }`}
        >
          <span>EQUITY & COMMODITY</span>{" "}
          <span className="gold-gradient-text font-bold">MARKET RESEARCH</span>
        </span>

        {showTagline && (
          <span
            className={`font-bold uppercase ${taglineSizes[size]} tracking-[0.25em] mt-0.5 flex items-center gap-1.5 font-mono ${
              isDarkTheme ? "text-amber-200/90" : "text-[#997c1f]"
            }`}
          >
            <span>RESEARCH</span>
            <span className="text-[#d4af37] text-[6px]">•</span>
            <span>ANALYSIS</span>
            <span className="text-[#d4af37] text-[6px]">•</span>
            <span>MARKET INSIGHTS</span>
          </span>
        )}
      </div>
    </div>
  );

  if (!isLink) {
    return LogoContent;
  }

  return (
    <Link href="/" className="inline-block focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 rounded-xl">
      {LogoContent}
    </Link>
  );
}
