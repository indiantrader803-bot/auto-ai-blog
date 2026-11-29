"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  PenTool,
  Image as ImageIcon,
  Table,
  Headphones,
  TrendingUp,
  Youtube,
  Workflow,
  Sparkles,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Lock
} from "lucide-react";
import { HUB_AI_TOOLS } from "@/lib/hub/toolDefinitions";

const TOOL_ICONS: Record<string, React.ReactNode> = {
  "pdf-assistant": <FileText className="w-6 h-6 text-cyan-400" />,
  "writing-studio": <PenTool className="w-6 h-6 text-indigo-400" />,
  "image-studio": <ImageIcon className="w-6 h-6 text-fuchsia-400" />,
  "spreadsheet-analyst": <Table className="w-6 h-6 text-emerald-400" />,
  "audio-assistant": <Headphones className="w-6 h-6 text-amber-400" />,
  "trading-intelligence": <TrendingUp className="w-6 h-6 text-rose-400" />,
  "youtube-automation": <Youtube className="w-6 h-6 text-red-500" />,
  "business-automation": <Workflow className="w-6 h-6 text-blue-400" />,
};

export default function SmartMagAiHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const toolsList = Object.values(HUB_AI_TOOLS);
  const categories = ["ALL", "Document", "Writing", "Visual", "Data", "Audio", "Finance", "Media", "Workflow"];

  const filteredTools = selectedCategory === "ALL"
    ? toolsList
    : toolsList.filter((t) => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#070b14]/80 border-b border-white/10 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#070b14] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="text-lg font-black tracking-wider uppercase text-white font-mono">
                SMARTMAG <span className="text-cyan-400">AI HUB</span>
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                app.thesmartmag.com
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/hub/pricing"
              className="px-4 py-2 rounded-xl text-xs font-mono font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Pricing &amp; Plans
            </Link>
            <Link
              href="/vip/login"
              className="px-4 py-2 rounded-xl text-xs font-mono font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/hub/pricing"
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-blue-400 hover:scale-105 transition-all shadow-md shadow-cyan-500/20"
            >
              Get Credits
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8 border-b border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-cyan-400">
            <Zap className="w-3.5 h-3.5" />
            <span>Commercial AI Cloud Ecosystem</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
            One Platform. <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Eight Powerful AI Tools.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Interrogate dense documents, craft high-converting business copy, reverse-engineer spreadsheets, transform audio recordings, and orchestrate automated workflows.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#tools"
              className="px-6 py-3 rounded-xl text-sm font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              <span>Explore AI Tools</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/hub/pricing"
              className="px-6 py-3 rounded-xl text-sm font-mono font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
            >
              Subscription Plans (from ₹199/mo)
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Filter & Grid */}
      <section id="tools" className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Cloud AI Production Suite
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Each execution is verified, server-isolated, and metered through your secure credit wallet.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20"
                    : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <div
              key={tool.slug}
              className="rounded-2xl p-6 bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {TOOL_ICONS[tool.slug] || <Sparkles className="w-6 h-6 text-cyan-400" />}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {tool.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    {tool.tagline}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-white/5">
                  {tool.capabilities.slice(0, 3).map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-4 border-t border-white/5">
                <Link
                  href={`/hub/tools/${tool.slug}`}
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-cyan-500 hover:text-black transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-cyan-500/20"
                >
                  <span>Launch Tool</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subscription Plans Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Razorpay 256-Bit Encrypted INR Gateway</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Transparent Subscription Plans</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Every subscription includes monthly recurring wallet credits and unlocked priority queues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { name: "Starter", price: "₹199", period: "month", credits: "250 Credits", desc: "For students & solo creators", popular: false },
            { name: "Creator", price: "₹499", period: "month", credits: "750 Credits", desc: "For full-time writers & bloggers", popular: true },
            { name: "Pro", price: "₹999", period: "month", credits: "2,000 Credits", desc: "For quantitative traders & agencies", popular: false },
            { name: "Business", price: "₹2,499", period: "month", credits: "6,000 Credits", desc: "For high-scale enterprise workflows", popular: false },
          ].map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 border flex flex-col justify-between relative ${
                plan.popular
                  ? "bg-gradient-to-b from-cyan-950/40 to-[#070b14] border-cyan-400 shadow-xl shadow-cyan-500/10 scale-[1.02]"
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-md">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1 font-mono">
                  <span className="text-3xl font-black text-white">{plan.price}</span>
                  <span className="text-xs text-slate-400">/ {plan.period}</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold">
                  {plan.credits}
                </div>
                <p className="text-xs text-slate-400">{plan.desc}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <Link
                  href="/hub/pricing"
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-center block text-black bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all"
                >
                  Choose {plan.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
