"use client";

import React, { useState, useEffect } from "react";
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
  Sun,
  Moon,
  Globe,
  Check
} from "lucide-react";
import { HUB_AI_TOOLS } from "@/lib/hub/toolDefinitions";
import { useTravelCurrency } from "@/context/TravelCurrencyContext";
import { SUPPORTED_CURRENCIES } from "@/lib/travel/currency";

const TOOL_ICONS: Record<string, React.ReactNode> = {
  "pdf-assistant": <FileText className="w-6 h-6 text-cyan-500" />,
  "writing-studio": <PenTool className="w-6 h-6 text-indigo-500" />,
  "image-studio": <ImageIcon className="w-6 h-6 text-fuchsia-500" />,
  "spreadsheet-analyst": <Table className="w-6 h-6 text-emerald-500" />,
  "audio-assistant": <Headphones className="w-6 h-6 text-amber-500" />,
  "trading-intelligence": <TrendingUp className="w-6 h-6 text-rose-500" />,
  "youtube-automation": <Youtube className="w-6 h-6 text-red-500" />,
  "business-automation": <Workflow className="w-6 h-6 text-blue-500" />,
};

const BASE_PLANS = [
  { name: "Starter", inr: 199, period: "month", credits: "250 Credits", desc: "For students & solo creators", popular: false },
  { name: "Creator", inr: 499, period: "month", credits: "750 Credits", desc: "For full-time writers & bloggers", popular: true },
  { name: "Pro", inr: 999, period: "month", credits: "2,000 Credits", desc: "For quantitative traders & agencies", popular: false },
  { name: "Business", inr: 2499, period: "month", credits: "6,000 Credits", desc: "For high-scale enterprise workflows", popular: false },
];

export default function SmartMagAiHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [isDark, setIsDark] = useState<boolean>(true);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const { currency, setCurrency, formatPrice, currencyInfo } = useTravelCurrency();

  useEffect(() => {
    const isDarkMode =
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
      setIsDark(true);
    }
  };

  const toolsList = Object.values(HUB_AI_TOOLS);
  const categories = ["ALL", "Document", "Writing", "Visual", "Data", "Audio", "Finance", "Media", "Workflow"];

  const filteredTools = selectedCategory === "ALL"
    ? toolsList
    : toolsList.filter((t) => t.category === selectedCategory);

  const currencyOptions = [
    { code: "INR", label: "₹ INR (India)", flag: "🇮🇳" },
    { code: "USD", label: "$ USD (United States)", flag: "🇺🇸" },
    { code: "EUR", label: "€ EUR (Europe)", flag: "🇪🇺" },
    { code: "GBP", label: "£ GBP (United Kingdom)", flag: "🇬🇧" },
    { code: "AED", label: "AED (United Arab Emirates)", flag: "🇦🇪" },
    { code: "AUD", label: "A$ AUD (Australia)", flag: "🇦🇺" },
    { code: "CAD", label: "C$ CAD (Canada)", flag: "🇨🇦" },
    { code: "SGD", label: "S$ SGD (Singapore)", flag: "🇸🇬" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 selection:bg-cyan-500 selection:text-black">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#070b14]/80 border-b border-slate-200 dark:border-white/10 px-4 sm:px-8 py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-white dark:bg-[#070b14] rounded-[10px] flex items-center justify-center transition-colors">
                <Sparkles className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="text-lg font-black tracking-wider uppercase text-slate-900 dark:text-white font-mono">
                SMARTMAG <span className="text-cyan-600 dark:text-cyan-400">AI HUB</span>
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20">
                tools.thesmartmag.com
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Country / Currency Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors flex items-center gap-1.5"
              >
                <span>{currencyInfo.flag}</span>
                <span>{currencyInfo.code}</span>
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5">
                    Select Your Currency
                  </div>
                  {currencyOptions.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => {
                        setCurrency(opt.code);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono transition-colors ${
                        currency === opt.code
                          ? "bg-cyan-500 text-black font-bold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{opt.flag}</span>
                        <span>{opt.label}</span>
                      </span>
                      {currency === opt.code && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Color Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Color Theme"
              className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-mono font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors flex items-center gap-1.5"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden md:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="hidden md:inline">Dark</span>
                </>
              )}
            </button>

            <Link
              href="/hub/pricing"
              className="hidden sm:inline-block px-3 py-2 rounded-xl text-xs font-mono font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/vip/login"
              className="px-3 py-2 rounded-xl text-xs font-mono font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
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
      <section className="relative overflow-hidden py-14 sm:py-20 px-4 sm:px-8 border-b border-slate-200 dark:border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-cyan-50 dark:bg-white/5 border border-cyan-200 dark:border-white/10 text-cyan-700 dark:text-cyan-400">
            <Zap className="w-3.5 h-3.5" />
            <span>Commercial AI Cloud Ecosystem • Localized in {currencyInfo.name}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            One Platform. <br />
            <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-indigo-600 dark:from-cyan-400 dark:via-teal-300 dark:to-indigo-400 bg-clip-text text-transparent">
              Eight Powerful AI Tools.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Interrogate dense documents, craft high-converting business copy, reverse-engineer spreadsheets, transform audio recordings, and orchestrate automated workflows.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#tools"
              className="px-6 py-3 rounded-xl text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              <span>Explore All 8 Tools</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/hub/pricing"
              className="px-6 py-3 rounded-xl text-xs sm:text-sm font-mono font-semibold text-slate-700 dark:text-white bg-slate-200/80 hover:bg-slate-300 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-300 dark:border-white/10 transition-colors"
            >
              Plans (From {formatPrice(199, "INR", false)}/mo)
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Filter & Grid */}
      <section id="tools" className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Cloud AI Production Suite
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select any tool below to launch its interactive workspace immediately.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20"
                    : "bg-slate-200/70 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/80 dark:hover:bg-white/10"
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
              className="rounded-2xl p-6 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 hover:border-cyan-500/50 dark:hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 group-hover:scale-110 transition-transform">
                    {TOOL_ICONS[tool.slug] || <Sparkles className="w-6 h-6 text-cyan-500" />}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-cyan-100 dark:bg-cyan-500/10 text-cyan-800 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20">
                    {tool.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
                    {tool.tagline}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-white/5">
                  {tool.capabilities.slice(0, 3).map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 dark:border-white/5">
                <Link
                  href={`/hub/tools/${tool.slug}`}
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-cyan-500 dark:hover:bg-cyan-500 hover:text-black dark:hover:text-black transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-cyan-500/20"
                >
                  <span>Launch {tool.name.replace("AI ", "")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subscription Plans Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-100 dark:bg-amber-500/10 text-amber-800 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Global Multi-Currency Checkout ({currencyInfo.code})</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Localized Subscription Plans
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Showing official regional pricing in {currencyInfo.flag} {currencyInfo.name} ({currencyInfo.code}).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {BASE_PLANS.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 border flex flex-col justify-between relative ${
                plan.popular
                  ? "bg-gradient-to-b from-cyan-50 to-white dark:from-cyan-950/40 dark:to-[#070b14] border-cyan-500 dark:border-cyan-400 shadow-xl shadow-cyan-500/10 scale-[1.02]"
                  : "bg-white dark:bg-white/[0.03] border-slate-200 dark:border-white/10"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-md">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1 font-mono">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {formatPrice(plan.inr, "INR", false)}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">/ {plan.period}</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-cyan-100 dark:bg-cyan-500/10 text-cyan-800 dark:text-cyan-400 text-xs font-mono font-bold">
                  {plan.credits}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{plan.desc}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/10">
                <Link
                  href="/hub/pricing"
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-center block text-black bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all shadow-md shadow-cyan-500/20"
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
