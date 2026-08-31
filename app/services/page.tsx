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
      title: "Equity & Index Derivatives Research",
      tagline: "NIFTY 50 • BANK NIFTY • SECTORAL EQUITIES",
      description:
        "In-depth structural trend evaluation, multi-timeframe volume profiling, Fibonacci expansion levels, and high-probability option chain dynamics.",
      features: [
        "Pre-market Index Strategy Briefs (Daily 8:45 AM)",
        "Key Intraday & Positional Support/Resistance Pivots",
        "Options Open Interest (OI) & Max Pain Clustering",
        "Harmonic & Wyckoff Breakout Confirmations",
      ],
      icon: TrendingUp,
      badge: "Flagship Coverage",
    },
    {
      title: "MCX Commodity & Bullion Intelligence",
      tagline: "GOLD • SILVER • CRUDE OIL • NATURAL GAS",
      description:
        "Comprehensive technical and macroeconomic intelligence across bullion and energy contracts mapped to global dollar index (DXY) correlations.",
      features: [
        "London & NY Session Liquidity Sweep Alerts",
        "Multi-exchange Inventory & Geo-risk Impact Models",
        "Intraday Pivot Maps with Strict Risk/Reward Frameworks",
        "Weekly Global Commodity Outlook Briefings",
      ],
      icon: Zap,
      badge: "High Volatility Focus",
    },
    {
      title: "Quantitative Price Action Models",
      tagline: "SYSTEMATIC ALGORITHMIC INSIGHTS",
      description:
        "Mathematical price geometry removing noise and sensationalism to deliver pure, actionable institutional setups with predefined stop boundaries.",
      features: [
        "Automated Multi-Timeframe Volatility Regimes",
        "Momentum Divergence & Mean Reversion Indicators",
        "Volume Spread Analysis (VSA) Verification",
        "Risk-Adjusted Position Sizing Guides",
      ],
      icon: BarChart3,
      badge: "Quantitative",
    },
    {
      title: "Institutional Consultation & Desk Access",
      tagline: "BESPOKE FINANCIAL ADVISORY & RESEARCH",
      description:
        "Direct one-on-one desk consultation for institutional family offices, high-net-worth market participants, and active proprietary desks.",
      features: [
        "Direct Hotline to Senior Research Strategists",
        "Custom Portfolio Risk & Exposure Audits",
        "Customized Derivative Hedging Frameworks",
        "Exclusive Quarterly Macro Symposium Access",
      ],
      icon: ShieldCheck,
      badge: "Institutional Only",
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
          <span>INSTITUTIONAL RESEARCH SERVICES</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          RESEARCH-BACKED <br />
          <span className="gold-gradient-text">MARKET INTELLIGENCE</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          We provide structured, data-driven equity and commodity research built on quantitative price geometry, rigorous multi-timeframe analysis, and disciplined risk frameworks.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="relative rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 p-8 sm:p-10 transition-all duration-300 group hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shadow-xs group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-700 uppercase tracking-wider">
                      {srv.badge}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-[#997c1f] uppercase tracking-widest block mb-1">
                    {srv.tagline}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-slate-950 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light mb-6">
                    {srv.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    {srv.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2.5 text-xs font-mono text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <button
                    onClick={() => setIsConsultationOpen(true)}
                    className="w-full py-3 rounded-xl bg-slate-50 border border-slate-200 hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#aa8218] hover:text-slate-950 text-slate-800 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:border-[#d4af37] shadow-xs"
                  >
                    <span>Request Service Access</span>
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
            Need Customized Research for Your Desk?
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto mb-8 font-light">
            Contact our institutional research team to discuss bespoke coverage parameters, live API integrations, and dedicated advisory briefings.
          </p>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button cursor-pointer shadow-md active:scale-95"
          >
            Schedule Institutional Call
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
