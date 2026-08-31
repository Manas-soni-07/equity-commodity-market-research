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
    city: "",
    interestedIn: "Equity Research",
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
          <span>CONTACT RESEARCH TEAM</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          LET&apos;S TALK ABOUT YOUR <br />
          <span className="gold-gradient-text">RESEARCH REQUIREMENTS</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-10">
          Have a question about our research services? Get in touch with our team.
        </p>
      </section>

      {/* Contact Information & Form Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desk Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Research Desk</h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-[#d4af37]/40 flex items-center justify-center text-[#997c1f] shrink-0 mt-0.5 shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 block mb-1">
                      OFFICE ADDRESS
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
                      EMAIL ADDRESS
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
                      PHONE NUMBER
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
                      OPERATING HOURS
                    </span>
                    <span className="text-slate-900 font-medium">
                      Monday - Friday: 08:00 AM - 11:30 PM IST
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Note */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4 shadow-xs">
              <ShieldCheck className="w-8 h-8 text-[#997c1f] shrink-0" />
              <div className="text-xs text-slate-600 font-light leading-relaxed">
                All communications and research enquiries are handled with strict professional confidentiality.
              </div>
            </div>
          </div>

          {/* Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Send an Enquiry</h3>
              <p className="text-xs text-slate-500 font-light mb-8">
                Fill in your details below and our team will get back to you.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-slate-900">Enquiry Received</h4>
                  <p className="text-xs text-slate-600">
                    Thank you, {formData.name}. Our research team will contact you at {formData.email} shortly.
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
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="yourname@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                        PHONE NUMBER *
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
                        CITY *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Mumbai, Delhi, Bengaluru"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                      INTERESTED IN *
                    </label>
                    <select
                      value={formData.interestedIn}
                      onChange={(e) => setFormData({ ...formData, interestedIn: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono transition-colors"
                    >
                      <option>Equity Research</option>
                      <option>Technical Analysis</option>
                      <option>Index Research</option>
                      <option>Commodity Research</option>
                      <option>Market Insights</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-700 mb-1.5 font-medium">
                      MESSAGE *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your research needs or question..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#d4af37] focus:bg-white focus:outline-none text-slate-900 text-xs font-mono resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8218] text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] gold-glow-button flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry</span>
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
