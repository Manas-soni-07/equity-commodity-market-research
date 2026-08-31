"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ConsultationModal from "@/components/ConsultationModal";
import {
  Check,
  ShieldCheck,
  Sparkles,
  Zap,
  TrendingUp,
  Award,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

export default function PricingPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"quarterly" | "annual">("annual");

  const plans = [
    {
      name: "EQUITY STRATEGY",
      badge: "Active Traders",
      tagline: "Essential Index & Sectoral Equity Intelligence",
      priceQuarterly: "₹14,999",
      priceAnnual: "₹44,999",
      period: billingCycle === "annual" ? "/ year" : "/ quarter",
      features: [
        "Daily Pre-Market Nifty 50 & Bank Nifty Brief (8:45 AM)",
        "Intraday Key Support, Resistance & Pivot Geometry",
        "Options Open Interest (OI) Analysis & Max Pain Levels",
        "Weekly High-Probability Sectoral Stock Setups",
        "Weekly Strategy Webcast & Recording Access",
        "Dedicated Telegram Broadcast Channel",
      ],
      popular: false,
      cta: "Get Equity Access",
    },
    {
      name: "MULTI-ASSET PRO",
      badge: "Most Popular",
      tagline: "Complete Equity + MCX Commodity Intelligence",
      priceQuarterly: "₹24,999",
      priceAnnual: "₹74,999",
      period: billingCycle === "annual" ? "/ year" : "/ quarter",
      features: [
        "All Equity Strategy Tier Benefits Included",
        "Full MCX Bullion Coverage (Gold, Silver)",
        "MCX Energy & Industrial Metals (Crude, Natural Gas)",
        "London & New York Session Global Overlap Alerts",
        "Harmonic Pattern & Wyckoff Volume Spread Alerts",
        "Direct Q&A Access in Weekly Analyst Strategy Rooms",
        "Risk & Position Sizing Calculator Suite",
      ],
      popular: true,
      cta: "Get Multi-Asset Pro",
    },
    {
      name: "INSTITUTIONAL DESK",
      badge: "Family Offices & Desks",
      tagline: "Bespoke Intelligence & Direct Strategist Access",
      priceQuarterly: "Custom",
      priceAnnual: "Custom",
      period: "Enterprise Tier",
      features: [
        "All Multi-Asset Pro Coverage Included",
        "Direct Private Hotline to Senior Strategists",
        "Custom Portfolio Hedging & Exposure Risk Models",
        "Raw Data Webhook & Real-Time Alert Feeds",
        "Bespoke Macro & Derivative Scenario Reports",
        "Quarterly In-Person / Private Institutional Briefing",
        "Multi-User Team License (Up to 10 Seats)",
      ],
      popular: false,
      cta: "Contact Institutional Desk",
    },
  ];

  const faqs = [
    {
      q: "How are research reports and briefs delivered?",
      a: "All daily briefs are dispatched directly to your registered encrypted member portal and real-time private Telegram channel prior to market opening hours.",
    },
    {
      q: "Does this include buy/sell tips or automated trade execution?",
      a: "No. Equity & Commodity Market Research is an institutional research platform. We provide objective technical analysis, structural pivots, and risk parameters. We do not provide speculative tips or execute trades.",
    },
    {
      q: "Can I upgrade my tier later?",
      a: "Yes, you can upgrade from Equity Strategy to Multi-Asset Pro or Institutional Desk at any time with prorated adjustments.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-[#d4af37]/30 selection:text-slate-950 overflow-x-hidden font-sans">
      <BackgroundGrid />
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Header */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>RESEARCH ACCESS TIERS</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          TRANSPARENT & INSTITUTIONAL <br />
          <span className="gold-gradient-text">RESEARCH PLANS</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          Select the analytical coverage matching your market focus. Every tier is built on mathematical price action, zero noise, and disciplined risk definition.
        </p>

        {/* Toggle */}
        <div className="inline-flex items-center p-1.5 rounded-2xl bg-slate-100 border border-slate-200 mb-12 shadow-xs">
          <button
            onClick={() => setBillingCycle("quarterly")}
            className={`px-5 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
              billingCycle === "quarterly"
                ? "bg-[#d4af37] text-slate-950 shadow-md shadow-[#d4af37]/20"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Quarterly
          </button>
          <button
            onClick={() => setBillingCycle("annual")}
            className={`px-5 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
              billingCycle === "annual"
                ? "bg-[#d4af37] text-slate-950 shadow-md shadow-[#d4af37]/20"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <span>Annual</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
              Save 25%
            </span>
          </button>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-b from-amber-50/40 via-white to-white border-2 border-[#d4af37] shadow-xl lg:-translate-y-2"
                  : "bg-white border border-slate-200 hover:border-[#d4af37]/50 shadow-md hover:shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#d4af37] to-[#aa8218] text-slate-950 font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                  Most Preferred
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold font-mono text-slate-900 tracking-wider">
                    {plan.name}
                  </h3>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                    {plan.badge}
                  </span>
                </div>

                <p className="text-xs text-slate-500 font-light mb-6 min-h-[32px]">
                  {plan.tagline}
                </p>

                <div className="mb-6 pb-6 border-b border-slate-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                      {billingCycle === "annual" ? plan.priceAnnual : plan.priceQuarterly}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[11px] font-mono font-bold text-[#997c1f] uppercase tracking-wider block">
                    What's Included:
                  </span>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700 font-light">
                      <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => setIsConsultationOpen(true)}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 hover:scale-105 gold-glow-button shadow-md active:scale-95"
                      : "bg-slate-50 border border-slate-200 text-slate-800 hover:bg-[#d4af37] hover:text-slate-950 hover:border-[#d4af37] shadow-xs active:scale-95"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-[#997c1f] uppercase tracking-widest block mb-2">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm"
            >
              <h4 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>{faq.q}</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light pl-6">
                {faq.a}
              </p>
            </div>
          ))}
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
