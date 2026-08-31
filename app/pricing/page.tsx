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

  const plans = [
    {
      name: "BASIC RESEARCH",
      badge: "Market Updates",
      tagline: "Essential market observations and selected reports",
      price: "₹____",
      period: "/ month",
      features: [
        "Market updates",
        "Selected research reports",
        "Market observations",
      ],
      popular: false,
      cta: "Get Started",
    },
    {
      name: "ADVANCED RESEARCH",
      badge: "Most Popular",
      tagline: "Comprehensive equity, index and commodity analysis",
      price: "₹____",
      period: "/ month",
      features: [
        "Equity research",
        "Index analysis",
        "Technical analysis",
        "Commodity research",
        "Market outlook",
      ],
      popular: true,
      cta: "Get Started",
    },
    {
      name: "PREMIUM RESEARCH",
      badge: "Comprehensive",
      tagline: "Full-spectrum intelligence and regular research updates",
      price: "₹____",
      period: "/ month",
      features: [
        "Comprehensive research",
        "Equity & index analysis",
        "Commodity analysis",
        "Technical insights",
        "Regular research updates",
      ],
      popular: false,
      cta: "Contact Research Team",
    },
  ];

  const faqs = [
    {
      q: "How are research reports delivered?",
      a: "Research reports and market observations are shared electronically via email briefs and updates.",
    },
    {
      q: "Does this include buy/sell tips or automated trade execution?",
      a: "No. Equity & Commodity Market Research provides research and market analysis for educational and informational purposes. We do not provide buy/sell calls, tips, or portfolio management.",
    },
    {
      q: "How can I get started?",
      a: "Click on 'Get Started' or 'Contact Research Team' to connect with our team and discuss your research requirements.",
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
          <span>RESEARCH SERVICES & PLANS</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          RESEARCH <br />
          <span className="gold-gradient-text">PRICING & PLANS</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-6">
          Choose a structured research plan tailored for your Indian market analysis requirements.
        </p>

        <div className="max-w-2xl mx-auto p-3 rounded-2xl bg-amber-50/80 border border-[#d4af37]/30 text-xs font-mono text-[#997c1f]">
          Pricing and research services are subject to the final service offering provided by the company.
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
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold font-mono text-slate-900 tracking-wider">
                    {plan.name}
                  </h3>
                  {!plan.popular && (
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-500 font-light mb-6 min-h-[32px]">
                  {plan.tagline}
                </p>

                <div className="mb-6 pb-6 border-b border-slate-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                      {plan.price}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[11px] font-mono font-bold text-[#997c1f] uppercase tracking-wider block">
                    Includes:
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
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
