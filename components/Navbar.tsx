"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS } from "@/lib/constants";
import {
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
            ? "bg-white/95 backdrop-blur-2xl border-b border-[#d4af37]/30 py-2.5 shadow-md shadow-slate-200/50"
            : "bg-white/80 backdrop-blur-md border-b border-slate-200/80 py-4 shadow-sm"
        }`}
      >
        {/* Top Gold Subtle Ambient Line */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center">
            <BrandLogo size="md" showTagline={true} />
          </div>

          {/* Desktop Navigation Links: Logo | Home | Services | About | Pricing | Contact | Career | Blog | CTA */}
          <nav
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden lg:flex items-center gap-1 bg-slate-100/90 border border-slate-200/90 p-1.5 rounded-full backdrop-blur-xl shadow-inner relative"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));

              const isHovered = hoveredPath === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredPath(link.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    isActive
                      ? "text-slate-950 font-extrabold"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  {/* Active background gradient pill */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] shadow-md shadow-[#d4af37]/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Hover glow animation */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navbar-hover-glow"
                      className="absolute inset-0 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 shadow-[0_0_12px_rgba(212,175,55,0.25)]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    />
                  )}

                  {/* Subtle Gold Underline / Glow Animation on Hover */}
                  <span
                    className={`absolute -bottom-0.5 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#d4af37] to-transparent transition-all duration-300 ${
                      !isActive && isHovered
                        ? "opacity-100 scale-x-100 shadow-[0_0_8px_#d4af37]"
                        : "opacity-0 scale-x-0"
                    }`}
                  />

                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </nav>


          {/* Desktop Right CTA: "Get Research" */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono tracking-wider uppercase transition-all duration-300 hover:scale-105 gold-glow-button flex items-center gap-2 cursor-pointer shadow-md active:scale-95"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Get Research</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenConsultation}
              className="px-3 py-1.5 rounded-lg bg-[#d4af37] text-slate-950 font-bold text-[11px] font-mono uppercase cursor-pointer shadow-xs"
            >
              Get Research
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-[#d4af37]/50 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#b89628]" /> : <Menu className="w-5 h-5" />}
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
            className="fixed inset-0 top-[65px] z-40 bg-white/98 backdrop-blur-2xl border-b border-slate-200 p-6 lg:hidden flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              {/* Brand Header In Drawer */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-50 via-amber-50/30 to-blue-50/40 border border-[#d4af37]/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#997c1f] uppercase tracking-widest block mb-0.5">
                    INSTITUTIONAL TERMINAL
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-300 text-[10px] font-mono text-emerald-700 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  LIVE
                </div>
              </div>

              {/* Mobile Navigation Links: ONLY Home, Services, About, Pricing, Contact, Career, Blog */}
              <div className="flex flex-col space-y-2">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname?.startsWith(link.href));

                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-3 rounded-xl border transition-all flex items-center justify-between group ${
                        isActive
                          ? "bg-amber-50/50 border-[#d4af37] text-[#997c1f] font-bold shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-800 hover:text-[#b89628] hover:border-[#d4af37]/50"
                      }`}
                    >
                      <span className="text-base font-bold font-sans tracking-wide">
                        {link.name}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                          isActive ? "text-[#b89628]" : "text-slate-400 group-hover:text-[#b89628]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Mobile Bottom Quick Actions */}
            <div className="pt-6 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase font-mono shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Get Research Access</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs font-mono text-slate-600">
                Institutional Research Desk • Mumbai BKC
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
