"use client";

import React from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { BRAND_CONFIG, NAV_LINKS } from "@/lib/constants";
import {
  Mail,
  Phone,
  MapPin,
  ShieldAlert,
  ArrowUpRight,
  Globe,
  Send,
  Lock,
} from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#020610] border-t border-[#15243e] pt-16 pb-12 text-slate-400 font-sans z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#15243e]">
          {/* Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="md" showTagline={true} theme="dark" />
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mt-4">
              Delivering institutional-grade market intelligence, quantitative price geometry, and objective research across Indian equity indices, sectoral equities, and global commodities.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#091024] border border-[#15243e] hover:border-[#d4af37] hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#091024] border border-[#15243e] hover:border-[#d4af37] hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Twitter X"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#091024] border border-[#15243e] hover:border-[#d4af37] hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage & Asset Classes (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Markets
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li className="text-slate-300">NIFTY 50</li>
              <li className="text-slate-300">SENSEX</li>
              <li className="text-slate-300">BANK NIFTY</li>
              <li className="text-slate-300">Indian Equities</li>
              <li className="text-slate-300">Commodities (Gold, Silver, Crude)</li>
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Contact Research Team
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.headquarters}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span className="font-mono text-slate-300">{BRAND_CONFIG.supportEmail}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span className="font-mono text-slate-300">{BRAND_CONFIG.contactPhone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory & Mandatory Compliance Disclaimer Block */}
        <div className="py-8 border-b border-[#15243e] space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-mono text-xs font-bold">
            <ShieldAlert className="w-4 h-4 text-[#d4af37]" />
            <span>IMPORTANT REGULATORY DISCLAIMER</span>
          </div>

          <p className="text-xs text-amber-200/90 font-medium">
            Market information and research provided on this website are for informational and educational purposes only and should not be considered investment advice, financial advice or a recommendation to buy or sell any security or commodity.
          </p>

          <p className="text-[11px] text-slate-400 leading-relaxed font-light">
            Investments in securities and commodities are subject to market risks. Please conduct your own research and consult a qualified financial professional where appropriate.
          </p>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <span>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Compliance Charter</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
