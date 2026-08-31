import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EQUITY & COMMODITY MARKET RESEARCH | Strategy • Analysis • Insight",
  description:
    "Institutional financial research platform delivering research-driven market analysis, technical insights, and actionable market intelligence across equities, derivatives, and commodities.",
  keywords: [
    "Equity Market Research",
    "Commodity Market Research",
    "Technical Analysis",
    "Nifty 50 Analysis",
    "Bank Nifty Derivatives",
    "MCX Gold Silver",
    "Crude Oil Intelligence",
    "Market Strategy",
  ],
  authors: [{ name: "Equity & Commodity Market Research Desk" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-[#d4af37]/30 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
