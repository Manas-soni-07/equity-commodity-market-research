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
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const openings = [
    {
      title: "Senior Quantitative Research Analyst (Equities)",
      department: "Equity & Derivatives Desk",
      location: "Mumbai BKC (Hybrid)",
      type: "Full-Time",
      experience: "5+ Years",
      description:
        "Lead quantitative technical modeling across Nifty 50, Bank Nifty, and NSE Top 200 liquid equities using multi-timeframe volume profiling, order flow dynamics, and harmonic price geometry.",
      requirements: [
        "Proven track record in quantitative price action & derivatives analysis.",
        "Deep familiarity with Wyckoff accumulation structures and Fibonacci confluence.",
        "Experience generating pre-market institutional briefs with disciplined risk limits.",
      ],
      icon: TrendingUp,
    },
    {
      title: "Commodity & Bullion Market Strategist",
      department: "MCX Research Desk",
      location: "Mumbai BKC (On-site)",
      type: "Full-Time",
      experience: "4+ Years",
      description:
        "Formulate daily and positional research on MCX Gold, Silver, Crude Oil, and Natural Gas integrated with global macroeconomic, DXY, and geopolitical risk matrices.",
      requirements: [
        "Deep expertise in MCX and global commodity exchange trading cycles.",
        "Understanding of London & NY session liquidity sweeps and inventory reports.",
        "Clear, concise written report creation capability under strict morning deadlines.",
      ],
      icon: Cpu,
    },
    {
      title: "Market Data & Algorithmic Pipeline Engineer",
      department: "Technology & Data Systems",
      location: "Mumbai BKC / Remote",
      type: "Full-Time",
      experience: "3+ Years",
      description:
        "Build and scale tick-level data pipelines, real-time market calculation engines, WebSocket streaming infrastructure, and institutional charting microservices.",
      requirements: [
        "Strong proficiency in TypeScript, Next.js, Node.js, Python, and TimescaleDB/PostgreSQL.",
        "Experience ingesting real-time NSE/MCX market feeds and WebSocket protocols.",
        "Passion for low-latency financial systems and UI/UX performance.",
      ],
      icon: Code2,
    },
    {
      title: "Institutional Research Desk Associate",
      department: "Client Relations & Intelligence",
      location: "Mumbai BKC (On-site)",
      type: "Full-Time",
      experience: "2+ Years",
      description:
        "Interface with family offices, HNW traders, and institutional subscribers to coordinate research dissemination, custom briefings, and webinar logistics.",
      requirements: [
        "Excellent written and verbal financial communication skills.",
        "Strong market literacy across equity derivatives and commodities.",
        "NISM Series XV / Research Analyst Certification preferred.",
      ],
      icon: Briefcase,
    },
  ];

  const perks = [
    { title: "Institutional Exposure", desc: "Work alongside veteran market strategists and proprietary research models." },
    { title: "Competitive Package", desc: "Industry-leading compensation with performance-based alpha bonuses." },
    { title: "BKC Financial Hub", desc: "Prime office location in Bandra Kurla Complex with modern high-tech research amenities." },
    { title: "Continuous Learning", desc: "Sponsorship for advanced technical analysis and quant certifications." },
  ];

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-[#d4af37]/30 selection:text-slate-950 overflow-x-hidden font-sans">
      <BackgroundGrid />
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Header */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>JOIN OUR RESEARCH TEAM</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          BUILD THE FUTURE OF <br />
          <span className="gold-gradient-text">MARKET INTELLIGENCE</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          We are seeking disciplined analysts, quantitative researchers, and software engineers who value mathematical rigor over market noise.
        </p>
      </section>

      {/* Perks Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {perks.map((p, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
            >
              <h4 className="text-base font-bold text-slate-900 mb-2">{p.title}</h4>
              <p className="text-xs text-slate-600 font-light leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Current Openings */}
        <div className="text-center mb-10">
          <span className="text-xs font-mono text-[#997c1f] uppercase tracking-widest block mb-2">
            OPEN POSITIONS
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">Current Opportunities</h2>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {openings.map((job, idx) => {
            const Icon = job.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/50 p-8 sm:p-10 transition-all duration-300 shadow-md hover:shadow-xl group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-slate-950 transition-colors">
                        {job.title}
                      </h3>
                      <span className="text-xs font-mono text-[#997c1f]">
                        {job.department}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                      {job.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                      {job.type}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed mb-6">
                  {job.description}
                </p>

                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  <span className="text-[11px] font-mono font-bold text-slate-900 uppercase tracking-wider block">
                    Key Qualifications:
                  </span>
                  {job.requirements.map((req, rIdx) => (
                    <div key={rIdx} className="flex items-center gap-2.5 text-xs text-slate-700 font-light">
                      <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                  <span className="text-xs font-mono text-slate-500">
                    Experience: <strong className="text-slate-900">{job.experience}</strong>
                  </span>

                  <a
                    href="mailto:careers@equitycommodityresearch.com"
                    className="px-6 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-[#d4af37] hover:text-slate-950 text-slate-800 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    <span>Apply via Email</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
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
