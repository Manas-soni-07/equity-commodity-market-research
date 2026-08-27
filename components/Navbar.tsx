"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS } from "@/lib/constants";
import {
  Menu,
  X,
  Radio,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Activity,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ["hero", "live-markets", "market-pulse", "research", "insights", "terminal", "process", "contact"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId === "hero" ? "home" : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeString(
        d.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#030712]/90 backdrop-blur-2xl border-b border-[#d4af37]/25 py-2.5 shadow-2xl shadow-black/80"
            : "bg-[#030712]/40 backdrop-blur-md border-b border-white/5 py-4"
        }`}
      >
        {/* Top Gold Subtle Ambient Line */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo with Official brandlogo.png */}
          <div className="flex items-center">
            <BrandLogo size="md" showTagline={true} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#060d1d]/80 border border-[#15243e] p-1.5 rounded-full backdrop-blur-xl shadow-inner">
            {NAV_LINKS.map((link) => {
              const linkKey = link.name.toLowerCase().replace(" ", "-");
              const isActive =
                activeSection === linkKey ||
                (linkKey === "home" && activeSection === "hero") ||
                (linkKey === "markets" && activeSection === "live-markets") ||
                (linkKey === "methodology" && activeSection === "process");

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#d4af37] to-[#aa8218] text-slate-950 shadow-md shadow-[#d4af37]/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Status Indicators & Primary Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Live Feed Market Beacon */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#091024] border border-[#d4af37]/30 text-[11px] font-mono text-slate-300 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-emerald-400 font-bold tracking-wider">NSE • MCX LIVE</span>
              {timeString && (
                <>
                  <span className="text-slate-600">|</span>
                  <span className="text-amber-200/90 font-medium">{timeString} IST</span>
                </>
              )}
            </div>

            {/* Direct Consultation / Get Research CTA Button */}
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-slate-950" />
              <span>Get Research</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenConsultation}
              className="px-3 py-1.5 rounded-lg bg-[#d4af37] text-slate-950 font-bold text-[11px] font-mono uppercase cursor-pointer"
            >
              Access
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#091024] border border-[#15243e] text-slate-300 hover:text-white hover:border-[#d4af37]/50 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#d4af37]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Slide-down Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[65px] z-40 bg-[#030712]/98 backdrop-blur-2xl border-b border-[#d4af37]/30 p-6 lg:hidden flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              {/* Brand Header In Drawer */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#091024] to-[#0e1b38] border border-[#d4af37]/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#d4af37] uppercase tracking-widest block mb-0.5">
                    INSTITUTIONAL TERMINAL
                  </span>
                  <span className="text-xs text-slate-300">Strategy • Analysis • Insight</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-mono text-emerald-400 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  LIVE
                </div>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col space-y-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl bg-[#060d1d] border border-[#15243e] text-base font-bold font-sans text-white hover:text-[#d4af37] hover:border-[#d4af37]/50 transition-all flex items-center justify-between group"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#d4af37] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile Bottom Quick Actions */}
            <div className="pt-6 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase font-mono shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Get Research Access</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="p-3 rounded-xl bg-[#091024] border border-[#15243e] text-center text-xs font-mono text-slate-400">
                Institutional Research Desk • Mumbai BKC
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
