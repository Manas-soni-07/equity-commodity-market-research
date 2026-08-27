"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ShieldCheck, AlertCircle, Sparkles } from "lucide-react";

export default function RiskCalculator() {
  const [accountCapital, setAccountCapital] = useState<number>(500000);
  const [riskPercent, setRiskPercent] = useState<number>(1.5);
  const [entryPrice, setEntryPrice] = useState<number>(25180);
  const [stopLoss, setStopLoss] = useState<number>(25050);
  const [targetPrice, setTargetPrice] = useState<number>(25570);

  // Calculations
  const riskAmount = (accountCapital * riskPercent) / 100;
  const priceRiskPerUnit = Math.abs(entryPrice - stopLoss);
  const priceRewardPerUnit = Math.abs(targetPrice - entryPrice);
  
  const recommendedQuantity = priceRiskPerUnit > 0
    ? Math.floor(riskAmount / priceRiskPerUnit)
    : 0;

  const totalRewardAmount = recommendedQuantity * priceRewardPerUnit;
  const riskRewardRatio = priceRiskPerUnit > 0
    ? (priceRewardPerUnit / priceRiskPerUnit).toFixed(2)
    : "0.00";

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-3xl bg-gradient-to-b from-[#091024] to-[#040814] border border-[#15243e] p-6 sm:p-10 shadow-2xl relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#15243e]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e3a8a]/20 border border-[#d4af37]/30 text-xs font-mono text-amber-200 mb-2">
              <Calculator className="w-3.5 h-3.5 text-[#d4af37]" />
              DISCIPLINED EXECUTION FRAMEWORK
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Institutional <span className="gold-gradient-text">Position & Risk Calculator</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light mt-1">
              Calculate exact position sizing and risk-to-reward ratios before placing trades.
            </p>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#060d1d] border border-amber-500/20 text-xs font-mono text-amber-200 max-w-md">
            <AlertCircle className="w-4 h-4 text-[#d4af37] shrink-0" />
            <span>Never risk more than 1-2% of total trading capital on any single market setup.</span>
          </div>
        </div>

        {/* Calculator Inputs & Outputs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          {/* Inputs (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-slate-300 block mb-1.5">
                Total Account Capital (₹)
              </label>
              <input
                type="number"
                value={accountCapital}
                onChange={(e) => setAccountCapital(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1d] border border-[#15243e] text-white font-mono text-sm focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-300 block mb-1.5">
                Risk Per Trade (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={riskPercent}
                onChange={(e) => setRiskPercent(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1d] border border-[#15243e] text-white font-mono text-sm focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-300 block mb-1.5">
                Entry Price (₹)
              </label>
              <input
                type="number"
                value={entryPrice}
                onChange={(e) => setEntryPrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1d] border border-[#15243e] text-white font-mono text-sm focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-300 block mb-1.5">
                Stop Loss Level (₹)
              </label>
              <input
                type="number"
                value={stopLoss}
                onChange={(e) => setStopLoss(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1d] border border-rose-500/30 text-rose-300 font-mono text-sm focus:outline-none focus:border-rose-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-mono text-slate-300 block mb-1.5">
                Target Objective (₹)
              </label>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1d] border border-emerald-500/30 text-emerald-300 font-mono text-sm focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {/* Results Display (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#060d1d] border border-[#d4af37]/30 p-6 flex flex-col justify-between space-y-4">
            <span className="text-xs font-mono text-[#d4af37] font-bold uppercase tracking-wider block">
              Calculated Risk Profile
            </span>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#091024] border border-[#15243e]">
                <span className="text-slate-400 block mb-1">Max Risk (₹)</span>
                <span className="text-base font-bold text-rose-400">
                  ₹{riskAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#091024] border border-[#15243e]">
                <span className="text-slate-400 block mb-1">Potential Gain (₹)</span>
                <span className="text-base font-bold text-emerald-400">
                  ₹{totalRewardAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#091024] border border-[#15243e] flex items-center justify-between font-mono">
              <div>
                <span className="text-xs text-slate-400 block">Risk : Reward</span>
                <span className="text-2xl font-extrabold text-white">1 : {riskRewardRatio}</span>
              </div>
              <span className={`px-2.5 py-1 rounded text-xs font-bold ${
                Number(riskRewardRatio) >= 2
                  ? "bg-emerald-950 text-emerald-400 border border-emerald-500/40"
                  : "bg-amber-950 text-amber-300 border border-amber-500/40"
              }`}>
                {Number(riskRewardRatio) >= 2 ? "High Asymmetry" : "Standard"}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#1e3a8a]/20 border border-[#1e3a8a] text-center font-mono">
              <span className="text-xs text-slate-300 block">Recommended Max Quantity:</span>
              <span className="text-2xl font-extrabold text-[#d4af37]">{recommendedQuantity} Units</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
