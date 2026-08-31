"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ConsultationModal from "@/components/ConsultationModal";
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  BarChart3,
  Layers,
  ArrowRight,
  Sparkles,
  PieChart,
  Activity,
  FileSpreadsheet,
} from "lucide-react";

export default function ServicesPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const services = [
    {
      title: "EQUITY RESEARCH",
      number: "SERVICE 01",
      tagline: "INDIAN LISTED COMPANIES • SECTORS • MARKET TRENDS",
      description:
        "Research and analysis covering Indian listed companies, sectors and equity-market trends.",
      features: [
        "Stock analysis",
        "Sector analysis",
        "Market trends",
        "Fundamental observations",
        "Technical observations",
      ],
      icon: TrendingUp,
    },
    {
      title: "TECHNICAL ANALYSIS",
      number: "SERVICE 02",
      tagline: "PRICE ACTION • SUPPORT & RESISTANCE • MOMENTUM",
      description:
        "Technical analysis designed to help understand price trends, support and resistance levels, momentum and market structure.",
      features: [
        "Support & Resistance",
        "Trend Analysis",
        "Breakouts",
        "Momentum",
        "Price Action",
        "Technical Levels",
      ],
      icon: Activity,
    },
    {
      title: "INDEX ANALYSIS",
      number: "SERVICE 03",
      tagline: "NIFTY 50 • SENSEX • BANK NIFTY",
      description:
        "Analysis of major Indian indices including NIFTY 50, SENSEX and BANK NIFTY.",
      features: [
        "Index trend",
        "Important levels",
        "Market structure",
        "Support & resistance",
        "Momentum",
      ],
      icon: BarChart3,
    },
    {
      title: "COMMODITY RESEARCH",
      number: "SERVICE 04",
      tagline: "GOLD • SILVER • CRUDE OIL",
      description:
        "Research and analysis covering major commodities traded in the Indian market.",
      features: [
        "Gold",
        "Silver",
        "Crude Oil",
        "Commodity trends",
        "Technical levels",
        "Market-moving factors",
      ],
      icon: Zap,
    },
    {
      title: "MARKET OUTLOOK",
      number: "SERVICE 05",
      tagline: "DAILY & WEEKLY MARKET SCENARIOS",
      description:
        "Structured market observations covering important developments, trends and potential market scenarios.",
      features: [
        "Daily market view",
        "Weekly market outlook",
        "Important events",
        "Sector trends",
        "Market sentiment",
      ],
      icon: Layers,
    },
    {
      title: "RESEARCH REPORTS",
      number: "SERVICE 06",
      tagline: "STRUCTURED & CLEAR MARKET DOSSIERS",
      description:
        "Structured research reports designed to present market information and analysis in a clear and easy-to-understand format.",
      features: [
        "Pre-market briefs",
        "Technical chart reports",
        "Sector performance reviews",
        "Commodity trend matrices",
        "Key level summaries",
      ],
      icon: FileSpreadsheet,
    },
  ];

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-[#d4af37]/30 selection:text-slate-950 overflow-x-hidden font-sans">
      <BackgroundGrid />
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Header Banner */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>INDIAN FINANCIAL MARKETS</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          OUR MARKET <br />
          <span className="gold-gradient-text">RESEARCH SERVICES</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          Research and analysis focused on Indian equities and commodity markets.
        </p>
      </section>

      {/* Services Grid (6 Services) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="relative rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 p-8 transition-all duration-300 group hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shadow-xs group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-amber-50 border border-[#d4af37]/30 text-[#997c1f] uppercase tracking-wider">
                      {srv.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-slate-950 transition-colors">
                    {srv.title}
                  </h3>
                  <span className="text-[10.5px] font-mono text-[#997c1f] uppercase tracking-wider block mb-3 font-bold">
                    {srv.tagline}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light mb-6">
                    {srv.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    {srv.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs font-mono text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <button
                    onClick={() => setIsConsultationOpen(true)}
                    className="w-full py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-[#d4af37] hover:text-slate-950 text-slate-800 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:border-[#d4af37] shadow-xs"
                  >
                    <span>Enquire About Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="p-10 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-amber-50/40 border border-[#d4af37]/40 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mb-4">
            STAY INFORMED. UNDERSTAND THE MARKET.
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto mb-8 font-light">
            Explore research and market insights focused on Indian equities, indices and commodities.
          </p>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button cursor-pointer shadow-md active:scale-95"
          >
            Contact Research Team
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
