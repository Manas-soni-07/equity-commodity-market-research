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
  Shield,
  Sparkles,
  PhoneCall,
} from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#030712]/90 backdrop-blur-xl border-b border-[#15243e] py-3 shadow-xl shadow-black/50"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <BrandLogo size="md" showTagline={true} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-mono font-bold tracking-wider uppercase text-slate-300 hover:text-[#d4af37] transition-colors relative group py-1"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#f3e5ab] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA Button & Live Beacon */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#091024] border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
              <Radio className="w-3 h-3 animate-pulse" />
              <span className="font-bold">LIVE FEED</span>
            </div>

            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <span>Get Research</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#091024] border border-[#15243e] text-slate-300 hover:text-white cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[70px] z-40 bg-[#030712]/98 backdrop-blur-2xl border-b border-[#15243e] p-6 lg:hidden flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-4">
              <div className="pb-4 border-b border-[#15243e]">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#d4af37]">
                  Navigation Menu
                </span>
              </div>

              <div className="flex flex-col space-y-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-bold font-sans text-white hover:text-[#d4af37] transition-colors py-2 border-b border-[#15243e]/50 flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase font-mono shadow-lg flex items-center justify-center gap-2"
              >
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
