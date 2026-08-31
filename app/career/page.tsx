"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ConsultationModal from "@/components/ConsultationModal";
import {
  Briefcase,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  Code2,
  TrendingUp,
  Cpu,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

export default function CareerPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const careerSections = [
    {
      title: "Research",
      desc: "Fundamental and macroeconomic research across Indian listed equities, indices and global commodity trends.",
      icon: TrendingUp,
    },
    {
      title: "Market Analysis",
      desc: "Technical analysis, chart geometry, price action, support and resistance mapping, and derivatives analysis.",
      icon: Cpu,
    },
    {
      title: "Technology",
      desc: "Market data infrastructure, charting systems, real-time calculation engines, and digital platforms.",
      icon: Code2,
    },
    {
      title: "Business Development",
      desc: "Client relations, institutional communications, and research distribution partnerships.",
      icon: Briefcase,
    },
    {
      title: "Operations",
      desc: "Research publishing, compliance coordination, quality control, and client support desk.",
      icon: ShieldCheck,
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
          <span>CAREERS AT ECMR</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          BUILD YOUR CAREER IN <br />
          <span className="gold-gradient-text">MARKET RESEARCH</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-8">
          We are always interested in connecting with professionals and individuals who are passionate about financial markets, research, analysis and technology.
        </p>

        <a
          href="mailto:careers@equitycommodityresearch.com"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 gold-glow-button shadow-md cursor-pointer active:scale-95"
        >
          <span>Send Your Resume</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>

      {/* Career Areas Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-mono text-[#997c1f] uppercase tracking-widest block mb-2">
            PRACTICE AREAS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Departments & Core Disciplines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {careerSections.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-[#d4af37]/30 flex items-center justify-center text-[#997c1f] mb-4 group-hover:scale-105 transition-transform shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-sans">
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

      {/* Current Openings Status */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-4">
          <span className="text-xs font-mono font-bold text-[#997c1f] uppercase tracking-widest block">
            CURRENT VACANCIES
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            No current openings. You can still share your profile with us.
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto font-light leading-relaxed">
            We review received profiles for upcoming requirements across equity research, technical analysis and market systems.
          </p>
          <div className="pt-4">
            <a
              href="mailto:careers@equitycommodityresearch.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 hover:bg-[#d4af37] hover:text-slate-950 text-slate-800 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-xs cursor-pointer"
            >
              <span>Send Your Resume to careers@equitycommodityresearch.com</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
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
