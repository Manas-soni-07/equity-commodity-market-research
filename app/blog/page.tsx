"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ConsultationModal from "@/components/ConsultationModal";
import ResearchModal from "@/components/ResearchModal";
import { RESEARCH_ARTICLES, ResearchArticle } from "@/lib/insightsData";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Clock,
  Calendar,
  Tag,
  TrendingUp,
  FileText,
} from "lucide-react";

export default function BlogPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ResearchArticle | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Indian Equities",
    "NIFTY & SENSEX",
    "Bank NIFTY",
    "Commodities",
    "Technical Analysis",
    "Market Outlook",
  ];

  const filteredArticles =
    selectedCategory === "All"
      ? RESEARCH_ARTICLES
      : selectedCategory === "NIFTY & SENSEX"
      ? RESEARCH_ARTICLES.filter((a) => a.category === "NIFTY 50" || a.category === "Indian Stock Market")
      : selectedCategory === "Commodities"
      ? RESEARCH_ARTICLES.filter((a) => a.category === "Gold & Silver" || a.category === "Crude Oil" || a.category === "Commodity Market")
      : selectedCategory === "Indian Equities"
      ? RESEARCH_ARTICLES.filter((a) => a.category === "Sector Analysis" || a.category === "Equity Research" || a.category === "Indian Stock Market")
      : selectedCategory === "Market Outlook"
      ? RESEARCH_ARTICLES.filter((a) => a.category === "Weekly Market Outlook")
      : RESEARCH_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-[#d4af37]/30 selection:text-slate-950 overflow-x-hidden font-sans">
      <BackgroundGrid />
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Header */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>RESEARCH & EDITORIAL DESK</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          MARKET RESEARCH & <br />
          <span className="gold-gradient-text">INSIGHTS</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          Insights and educational content covering Indian equities, indices and commodities.
        </p>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#d4af37] text-slate-950 shadow-md shadow-[#d4af37]/20"
                  : "bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-[#d4af37]/40 shadow-xs"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 p-7 transition-all duration-300 flex flex-col justify-between group shadow-md hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 uppercase tracking-wider">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                    <Clock className="w-3 h-3 text-[#d4af37]" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-950 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-light mb-6">
                  {article.shortDescription}
                </p>

                {/* Key Levels Preview */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 mb-6">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-500">BIAS:</span>
                    <span
                      className={`font-bold px-2 py-0.5 rounded ${
                        article.keyLevels.bias === "BULLISH"
                          ? "text-emerald-700 bg-emerald-50"
                          : article.keyLevels.bias === "BEARISH"
                          ? "text-rose-700 bg-rose-50"
                          : "text-amber-800 bg-amber-50"
                      }`}
                    >
                      {article.keyLevels.bias}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono mt-1 pt-1 border-t border-slate-200">
                    <span className="text-slate-500">KEY PIVOT:</span>
                    <span className="text-slate-900 font-bold">{article.keyLevels.keyPivot}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {article.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-500">
                  {article.date}
                </span>

                <button
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#997c1f] group-hover:text-slate-950 uppercase tracking-wider cursor-pointer transition-colors"
                >
                  <span>Read Brief</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <ResearchModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </main>
  );
}
