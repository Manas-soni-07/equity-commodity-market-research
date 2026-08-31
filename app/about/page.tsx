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

   
      {/* Core Mission & Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold text-[#997c1f] uppercase tracking-widest block">
              OUR MISSION
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Empowering Market Participants With Objective Intelligence.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
              In markets overwhelmed by conflicting opinions, 24/7 noise, and sensationalist trading calls, our mission is to provide an anchor of mathematical objectivity.
            </p>
            <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
              We leverage advanced price geometry, volume profile distributions, multi-exchange order flow, and Wyckoff market mechanics to construct high-probability structural frameworks.
            </p>

            <div className="pt-4 flex flex-wrap gap-4 text-xs font-mono text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                <span>Zero Retail Hype</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                <span>Strict Disclosures</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                <span>Institutional Grade</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#d4af37]/40 transition-colors"
                >
                  <Icon className="w-6 h-6 text-[#997c1f] mb-3" />
                  <h4 className="text-base font-bold text-slate-900 mb-2">{val.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-[#997c1f] uppercase tracking-widest block mb-2">
            RESEARCH STANDARDS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Built Around Pure Market Discipline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_ITEMS.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/50 shadow-sm hover:shadow-md transition-all"
            >
              <span className="text-2xl font-mono font-extrabold text-[#d4af37] block mb-3">
                {item.number}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-amber-50/40 border border-[#d4af37]/40 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Connect With Our Senior Strategists
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-8 max-w-xl mx-auto font-light">
            Whether you operate an active derivative desk, family office, or independent trading practice, our research delivers the structural edge you require.
          </p>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button flex items-center justify-center gap-2 mx-auto cursor-pointer shadow-md active:scale-95"
          >
            <span>Request Research Access</span>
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
