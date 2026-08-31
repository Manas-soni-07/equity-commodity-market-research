"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  Send,
  CheckCircle,
  Building,
  Mail,
  User,
  Phone,
  Sparkles,
} from "lucide-react";
import confetti from "canvas-confetti";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [assetInterests, setAssetInterests] = useState<string[]>(["Equity Indices"]);
  const [traderType, setTraderType] = useState("Discretionary / Prop Trader");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleInterest = (interest: string) => {
    setAssetInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#d4af37", "#f3e5ab", "#38bdf8"],
      });
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Dialog Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-10 z-10 text-slate-800"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-[#d4af37] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-[#d4af37] flex items-center justify-center text-[#997c1f] mx-auto shadow-md">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">Request Received</h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Our institutional research desk will review your requirements and provide you with access credentials and the latest pre-market technical dossier.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-[#d4af37] text-slate-950 font-bold font-mono text-xs uppercase cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-[#d4af37]/40 text-[11px] font-mono text-[#997c1f] mb-2 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                INSTITUTIONAL CLIENT ONBOARDING
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Request <span className="gold-gradient-text">Research Access</span>
              </h3>
              <p className="text-xs text-slate-600 mt-1 font-light">
                Receive daily strategy briefs, harmonic technical setups, and commodity reports.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-slate-700 font-medium block mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="text"
                    placeholder="e.g. Vikramaditya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-[#d4af37] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-medium block mb-1">Work / Personal Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="email"
                      placeholder="vikram@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-[#d4af37] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 font-medium block mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-[#d4af37] focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1.5">Asset Classes of Interest</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {["Equity Indices", "Stock Futures", "MCX Bullion", "MCX Energy", "Global FX"].map(
                    (asset) => (
                      <button
                        type="button"
                        key={asset}
                        onClick={() => toggleInterest(asset)}
                        className={`p-2 rounded-xl border text-[11px] text-center cursor-pointer transition-colors ${
                          assetInterests.includes(asset)
                            ? "bg-amber-50 border-[#d4af37] text-[#997c1f] font-bold shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {asset}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Trading Profile / Background</label>
                <select
                  value={traderType}
                  onChange={(e) => setTraderType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-[#d4af37] focus:bg-white transition-colors"
                >
                  <option>Discretionary / Prop Trader</option>
                  <option>Family Office / HNI Investor</option>
                  <option>Quantitative / Algorithmic Analyst</option>
                  <option>Corporate Treasury / Hedger</option>
                  <option>Independent Active Trader</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-sm tracking-wider uppercase font-mono shadow-md transition-all duration-300 hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Submit Research Request</span>
              <Send className="w-4 h-4" />
            </button>

            <p className="text-[10px] font-mono text-center text-slate-500">
              Zero spam. Your contact credentials are encrypted and strictly protected.
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
