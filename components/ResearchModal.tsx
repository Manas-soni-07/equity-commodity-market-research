"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ResearchArticle } from "@/lib/insightsData";
import {
  X,
  Calendar,
  Clock,
  User,
  ShieldAlert,
  Download,
  Share2,
  CheckCircle,
  TrendingUp,
  BarChart2,
  FileText,
  Sparkles,
} from "lucide-react";

interface ResearchModalProps {
  article: ResearchArticle | null;
  onClose: () => void;
}

export default function ResearchModal({ article, onClose }: ResearchModalProps) {
  if (!article) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#060d1d] border border-[#d4af37]/40 rounded-3xl shadow-2xl overflow-y-auto z-10 p-6 sm:p-10 text-slate-200"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-[#091024] border border-[#15243e] text-slate-400 hover:text-white hover:border-[#d4af37] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Metadata */}
          <div className="space-y-4 pr-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-md bg-[#1e3a8a]/40 border border-[#1e3a8a] text-xs font-mono font-bold text-sky-300 uppercase">
                {article.category}
              </span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#d4af37]" />
                {article.date}
              </span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                {article.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              {article.title}
            </h2>

            <div className="flex items-center gap-3 pt-2 text-xs font-mono text-slate-300">
              <div className="w-8 h-8 rounded-full bg-[#0e1b38] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <User className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block">{article.author}</span>
                <span className="text-[11px] text-slate-400">{article.authorRole}</span>
              </div>
            </div>
          </div>

          {/* Key Levels Highlight Box */}
          <div className="my-8 p-6 rounded-2xl bg-[#091024] border border-[#d4af37]/30 shadow-lg">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#d4af37] mb-4 flex items-center gap-2">
              <BarChart2 className="w-4 h-4" />
              INSTITUTIONAL TECHNICAL MATRIX & KEY LEVELS
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block mb-0.5">Bias:</span>
                <span className="text-emerald-400 font-bold text-sm">{article.keyLevels.bias}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block mb-0.5">Key Pivot:</span>
                <span className="text-white font-bold text-sm">{article.keyLevels.keyPivot}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block mb-0.5">Primary Support:</span>
                <span className="text-emerald-400 font-bold text-sm">{article.keyLevels.primarySupport}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block mb-0.5">Primary Resistance:</span>
                <span className="text-rose-400 font-bold text-sm">{article.keyLevels.primaryResistance}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#060d1d] border border-[#15243e]">
                <span className="text-slate-400 block mb-0.5">Expansion Target:</span>
                <span className="text-[#d4af37] font-bold text-sm">{article.keyLevels.secondaryResistance}</span>
              </div>
            </div>
          </div>

          {/* Article Body Content */}
          <div className="space-y-6 text-sm leading-relaxed font-light text-slate-300">
            <div>
              <h4 className="text-base font-bold text-white mb-2 font-sans">Executive Summary</h4>
              <p className="p-4 rounded-xl bg-[#081023] border border-[#15243e] text-slate-200">
                {article.executiveSummary}
              </p>
            </div>

            <div>
              <h4 className="text-base font-bold text-white mb-3 font-sans">Technical Observations</h4>
              <ul className="space-y-2.5">
                {article.technicalObservations.map((obs, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>{obs}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold text-white mb-3 font-sans">Macro & Flow Drivers</h4>
              <ul className="space-y-2.5">
                {article.macroFactors.map((factor, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold text-white mb-3 font-sans">Risk Considerations & Invalidation</h4>
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2 text-xs">
                {article.riskConsiderations.map((risk, i) => (
                  <p key={i} className="text-rose-300 font-mono">
                    ⚠️ {risk}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Disclaimer in Modal */}
          <div className="mt-8 p-4 rounded-xl bg-[#091024] border border-[#15243e] text-[11px] font-mono text-slate-400 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            <span>
              Disclaimer: This research paper is strictly for informational & educational purposes. No content constitutes investment advice.
            </span>
          </div>

          {/* Footer Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#15243e]">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded bg-[#091024] text-[11px] font-mono text-slate-400 border border-[#15243e]">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => alert("Research PDF Brief compiled successfully.")}
                className="px-4 py-2.5 rounded-xl bg-[#0e1b38] border border-[#d4af37]/40 text-[#f3e5ab] text-xs font-mono font-bold hover:bg-[#d4af37] hover:text-slate-950 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export PDF Report</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
