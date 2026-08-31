"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RESEARCH_ARTICLES, ResearchArticle } from "@/lib/insightsData";
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Tag,
  Share2,
} from "lucide-react";

interface InsightsProps {
  onSelectArticle: (article: ResearchArticle) => void;
}

export default function Insights({ onSelectArticle }: InsightsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Weekly Market Outlook",
    "NIFTY 50",
    "Bank NIFTY",
    "Sector Analysis",
    "Gold & Silver",
    "Crude Oil",
  ];

  const filteredArticles = selectedCategory === "All"
    ? RESEARCH_ARTICLES
    : RESEARCH_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <section id="insights" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 mb-3 shadow-sm"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#997c1f]">
            Editorial Research & Strategy
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          LATEST MARKET <span className="gold-gradient-text">INSIGHTS</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-light"
        >
          In-depth technical evaluations, commodity macro perspectives, and weekly derivative analysis authored by our research desk.
        </motion.p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
              selectedCategory === category
                ? "bg-[#d4af37] text-slate-950 shadow-md shadow-[#d4af37]/20"
                : "bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-[#d4af37]/50 shadow-xs"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredArticles.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -6 }}
            className="rounded-3xl bg-white border border-slate-200 hover:border-[#d4af37]/60 p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative"
          >
            {/* Top gold shimmer bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent group-hover:via-[#d4af37] transition-all duration-300" />

            <div>
              {/* Category & Date Metadata */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-[11px] font-mono font-bold text-blue-800 uppercase">
                  {article.category}
                </span>
                <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#d4af37]" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold font-sans text-slate-900 group-hover:text-slate-950 transition-colors leading-snug mb-3 line-clamp-2">
                {article.title}
              </h3>

              {/* Short description */}
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-light line-clamp-3">
                {article.shortDescription}
              </p>

              {/* Technical Bias Pill */}
              <div className="flex items-center gap-2 mb-6 pt-4 border-t border-slate-100 text-xs font-mono">
                <span className="text-slate-500">Bias:</span>
                <span
                  className={`px-2 py-0.5 rounded font-bold ${
                    article.keyLevels.bias === "BULLISH"
                      ? "text-emerald-700 bg-emerald-50"
                      : article.keyLevels.bias === "BEARISH"
                      ? "text-rose-700 bg-rose-50"
                      : "text-amber-800 bg-amber-50"
                  }`}
                >
                  {article.keyLevels.bias}
                </span>
                <span className="text-slate-500 ml-auto truncate max-w-[120px]">
                  Pivot: {article.keyLevels.keyPivot}
                </span>
              </div>
            </div>

            {/* Read Analysis CTA Button */}
            <button
              onClick={() => onSelectArticle(article)}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-[#d4af37] text-slate-800 hover:text-slate-950 font-bold text-xs font-mono border border-slate-200 hover:border-[#d4af37] transition-all duration-300 flex items-center justify-between group/btn cursor-pointer shadow-xs"
            >
              <span>Read Analysis</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
