"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ConsultationModal from "@/components/ConsultationModal";
import { BRAND_CONFIG } from "@/lib/constants";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  Send,
  CheckCircle2,
  Building2,
} from "lucide-react";

export default function ContactPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    assetClass: "Multi-Asset (Equities & Commodities)",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="relative min-h-screen bg-white text-slate-900 selection:bg-[#d4af37]/30 selection:text-slate-950 overflow-x-hidden font-sans">
      <BackgroundGrid />
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Header */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-[#d4af37]/40 text-xs font-mono text-[#997c1f] mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>INSTITUTIONAL RESEARCH DESK</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          GET IN TOUCH WITH OUR <br />
          <span className="gold-gradient-text">STRATEGY DESK</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          Connect directly with our market research analysts and institutional desk in Bandra Kurla Complex (BKC), Mumbai.
        </p>
      </section>

      {/* Contact Information & Form Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desk Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Desk Headquarters</h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shrink-0 mt-0.5 shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 block mb-1">
                      PHYSICAL OFFICE
                    </span>
                    <span className="text-slate-900 font-medium leading-relaxed">
                      {BRAND_CONFIG.headquarters}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shrink-0 mt-0.5 shadow-xs">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 block mb-1">
                      OFFICIAL RESEARCH INQUIRIES
                    </span>
                    <span className="font-mono text-slate-900 font-medium">
                      {BRAND_CONFIG.supportEmail}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shrink-0 mt-0.5 shadow-xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 block mb-1">
                      DESK DIRECT TELEPHONE
                    </span>
                    <span className="font-mono text-slate-900 font-medium">
                      {BRAND_CONFIG.contactPhone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shrink-0 mt-0.5 shadow-xs">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 block mb-1">
                      MARKET OPERATING HOURS
                    </span>
                    <span className="text-slate-900 font-medium">
                      Monday - Friday: 08:00 AM - 11:30 PM IST (NSE & MCX Sessions)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Guarantee */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4 shadow-xs">
              <ShieldCheck className="w-8 h-8 text-[#997c1f] shrink-0" />
              <div className="text-xs text-slate-600 font-light leading-relaxed">
                All communications and client inquiries are handled under strict confidentiality protocols by SEBI research standards.
              </div>
            </div>
          </div>

          {/* Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Send an Institutional Inquiry</h3>
              <p className="text-xs text-slate-500 font-light mb-8">
                Fill in your details below and a senior research specialist will respond within 2 market hours.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-slate-900">Inquiry Received</h4>
                  <p className="text-xs text-slate-600">
                    Thank you, {formData.name}. Our research desk will contact you at {formData.email} shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Vikram Singhania"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                        OFFICIAL EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="v.singhania@firm.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                        CONTACT NUMBER *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98200 00000"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                        PRIMARY ASSET CLASS *
                      </label>
                      <select
                        value={formData.assetClass}
                        onChange={(e) => setFormData({ ...formData, assetClass: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      >
                        <option>Multi-Asset (Equities & Commodities)</option>
                        <option>NSE Nifty & Bank Nifty Derivatives</option>
                        <option>MCX Bullion (Gold & Silver)</option>
                        <option>MCX Energy (Crude & Natural Gas)</option>
                        <option>Institutional Family Office Desk</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                      MESSAGE / SPECIFIC REQUIREMENTS *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your research needs, asset focus, or desk inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] gold-glow-button flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Transmit Inquiry to Desk</span>
                  </button>
                </form>
              )}
            </div>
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
