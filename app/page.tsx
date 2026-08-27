"use client";

import React, { useState } from "react";
import BackgroundGrid from "@/components/BackgroundGrid";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarketTicker from "@/components/MarketTicker";
import LiveMarkets from "@/components/LiveMarkets";
import MarketPulse from "@/components/MarketPulse";
import ResearchSection from "@/components/ResearchSection";
import FeaturedAnalysis from "@/components/FeaturedAnalysis";
import Insights from "@/components/Insights";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import MarketTerminal from "@/components/MarketTerminal";
import RiskCalculator from "@/components/RiskCalculator";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ResearchModal from "@/components/ResearchModal";
import ConsultationModal from "@/components/ConsultationModal";
import { RESEARCH_ARTICLES, ResearchArticle } from "@/lib/insightsData";

export default function Home() {
  const [selectedArticle, setSelectedArticle] = useState<ResearchArticle | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenSampleReport = (categoryTitle: string) => {
    // Find an article corresponding to category or default to first
    const found = RESEARCH_ARTICLES.find((a) =>
      a.category.toLowerCase().includes(categoryTitle.toLowerCase().split(" ")[0])
    ) || RESEARCH_ARTICLES[0];
    setSelectedArticle(found);
  };

  return (
    <main className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-[#d4af37] selection:text-slate-950 overflow-x-hidden font-sans">
      {/* Background dynamic canvas grid and financial particles */}
      <BackgroundGrid />

      {/* Global Navigation */}
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Live Market Continuous Marquee Ticker */}
      <MarketTicker />

      {/* Section 4: Live Market Intelligence (Charts & Multi-Asset Hub) */}
      <LiveMarkets />

      {/* Section 5: Market Pulse (Trend, Breadth, VIX, Movers, 52W Extremes) */}
      <MarketPulse />

      {/* Section 6: Our Market Research (Equity, Commodity, Technical) */}
      <ResearchSection onOpenReport={handleOpenSampleReport} />

      {/* Section 8: Featured Market Analysis (What is the Market Telling Us?) */}
      <FeaturedAnalysis />

      {/* Section 7: Latest Market Insights (Editorial Research Hub) */}
      <Insights onSelectArticle={(article) => setSelectedArticle(article)} />

      {/* Section 11: Premium Market Terminal Section (YOUR MARKET. YOUR EDGE.) */}
      <MarketTerminal />

      {/* Section 9: Why Choose Us (Research Built Around The Market) */}
      <WhyChooseUs />

      {/* Section 10: Process Section (Methodology 01 Data -> 05 Action) */}
      <Process />

      {/* Interactive Risk & Position Sizing Calculator */}
      <RiskCalculator />

      {/* Section 12: Cinematic CTA */}
      <CTA onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Section 13: Footer with Regulatory Disclaimers */}
      <Footer />

      {/* Interactive Deep-Dive Report Modal */}
      <ResearchModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* Interactive Institutional Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </main>
  );
}
