"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ConsultationModal from "@/components/ConsultationModal";
import BrandLogo from "@/components/BrandLogo";
import { BRAND_CONFIG, WHY_CHOOSE_US_ITEMS } from "@/lib/constants";
import {
  ShieldCheck,
  Award,
  Users,
  Target,
  BarChart2,
  Lock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function AboutPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const stats = [
    { label: "Market Experience", value: "15+ Years" },
    { label: "Multi-Asset Coverage", value: "NSE & MCX" },
    { label: "Daily Actionable Briefs", value: "Institutional" },
    { label: "Analytical Framework", value: "Quantitative" },
  ];

  const values = [
    {
      title: "Data Over Intuition",
      desc: "Every signal, pivot, and harmonic level is derived from objective mathematical price geometry and multi-exchange order flow.",
      icon: BarChart2,
    },
    {
      title: "Zero Sensationalism",
      desc: "We eliminate emotional noise, unrealistic market claims, and hyperbole to deliver concise, institutional-grade clarity.",
      icon: Lock,
    },
    {
      title: "Disciplined Risk-First Approach",
      desc: "Capital preservation precedes alpha generation. Every research piece features clear structural invalidation levels.",
      icon: ShieldCheck,
    },
    {
      title: "Institutional Quality",
      desc: "Delivering research depth equivalent to premier global market desks for informed traders and institutional participants.",
      icon: Award,
    },
  ];

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-[#d4af37]/30 selection:text-slate-950 overflow-x-hidden font-sans">
      <BackgroundGrid />
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

   
   
      {/* Header Banner */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>ABOUT OUR FIRM</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          ABOUT EQUITY & COMMODITY <br />
          <span className="gold-gradient-text">MARKET RESEARCH</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-6">
          Understanding Indian Markets Through Research & Analysis.
        </p>
      </section>

      {/* Core Mission & Story */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-8 sm:p-14 space-y-6">
          <div className="max-w-4xl">
            <span className="text-xs font-mono font-bold text-[#997c1f] uppercase tracking-widest block mb-2">
              WHO WE ARE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-6">
              Dedicated Research for Indian Equities, Indices & Commodities
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 font-light leading-relaxed">
              <p>
                Equity & Commodity Market Research is focused on providing structured research and market analysis for the Indian financial markets.
              </p>
              <p>
                Our focus is on equities, major Indian indices and commodities, with research covering market trends, technical levels, price action and important market developments.
              </p>
              <p>
                Our objective is to make market information easier to understand by presenting relevant research in a clear and structured format.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH TO MARKET RESEARCH */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-[#997c1f] uppercase tracking-widest block mb-2">
            RESEARCH METHODOLOGY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            OUR APPROACH TO <span className="gold-gradient-text">MARKET RESEARCH</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "MARKET DATA",
              desc: "Monitor relevant market information and price movements.",
              icon: BarChart2,
            },
            {
              step: "02",
              title: "TECHNICAL ANALYSIS",
              desc: "Study trends, momentum, support, resistance and price action.",
              icon: Target,
            },
            {
              step: "03",
              title: "MARKET CONTEXT",
              desc: "Consider important market developments and broader conditions.",
              icon: Users,
            },
            {
              step: "04",
              title: "RESEARCH",
              desc: "Present observations in a structured research format.",
              icon: ShieldCheck,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-[#d4af37]/30 flex items-center justify-center text-[#997c1f] shadow-xs group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-mono font-extrabold text-[#d4af37]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2 font-mono uppercase tracking-wider">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Consultation Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-amber-50/40 border border-[#d4af37]/40 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            STAY INFORMED. UNDERSTAND THE MARKET.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-8 max-w-xl mx-auto font-light">
            Explore research and market insights focused on Indian equities, indices and commodities.
          </p>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button flex items-center justify-center gap-2 mx-auto cursor-pointer shadow-md active:scale-95"
          >
            <span>Contact Research Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <Footer />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </main>
  );
}
