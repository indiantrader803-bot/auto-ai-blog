"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Zap, CreditCard, Sun, Moon, Globe, Check } from "lucide-react";
import { useTravelCurrency } from "@/context/TravelCurrencyContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const SUBSCRIPTION_PLANS = [
  { id: "starter", name: "Starter", priceInr: 199, credits: 250, period: "month", popular: false, desc: "For students and solo creators" },
  { id: "creator", name: "Creator", priceInr: 499, credits: 750, period: "month", popular: true, desc: "For professional writers and creators" },
  { id: "pro", name: "Pro", priceInr: 999, credits: 2000, period: "month", popular: false, desc: "For quantitative traders and analysts" },
  { id: "business", name: "Business", priceInr: 2499, credits: 6000, period: "month", popular: false, desc: "For teams and high-scale business automation" },
];

const CREDIT_PACKS = [
  { id: "mini", name: "Mini Top-Up", credits: 100, priceInr: 99 },
  { id: "standard", name: "Standard Pack", credits: 350, priceInr: 299 },
  { id: "advanced", name: "Advanced Pack", credits: 1000, priceInr: 799 },
  { id: "enterprise", name: "Enterprise Pack", credits: 2800, priceInr: 1999 },
];

export default function HubPricingPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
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

  const handlePurchase = async (type: "SUBSCRIPTION" | "CREDIT_PACK", item: any) => {
    setLoading(item.id);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      // 1. Create Order on Server (Always anchored in INR paise on Razorpay)
      const res = await fetch("/api/hub/billing/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemType: type,
          itemId: item.id,
          amountInr: item.priceInr,
          packCredits: item.credits,
        }),
      });

      const orderData = await res.json();
      if (!res.ok || !orderData.success) {
        if (res.status === 401) {
          setErrorMsg("Please sign in or register to purchase credits.");
        } else {
          setErrorMsg(orderData.error || "Failed to initialize payment.");
        }
        setLoading(null);
        return;
      }

      // 2. Load Razorpay Script dynamically if needed
      if (!window.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load Razorpay checkout SDK"));
          document.body.appendChild(script);
        });
      }

      // 3. Launch Razorpay Modal
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "SmartMag AI Hub",
        description: `${item.name} (${item.credits} Credits) - Localized: ${formatPrice(item.priceInr, "INR", false)}`,
        order_id: orderData.orderId,
        handler: async (response: any) => {
          try {
            const verifyRes = await fetch("/api/hub/billing/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                itemType: type,
                itemId: item.id,
                creditsToAdd: item.credits,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              setSuccessMsg(`Payment Successful! ${item.credits} credits have been added to your wallet.`);
            } else {
              setErrorMsg(verifyData.error || "Payment verification failed.");
            }
          } catch (e: any) {
            setErrorMsg(e.message || "Failed to verify transaction.");
          }
        },
        theme: { color: "#06b6d4" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to initiate checkout.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 selection:bg-cyan-500 selection:text-black">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#070b14]/80 border-b border-slate-200 dark:border-white/10 px-4 sm:px-8 py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/hub"
            className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to AI Hub</span>
          </Link>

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

            {/* Color Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Color Theme"
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors flex items-center gap-1.5"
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

            <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Razorpay Secured</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Pricing Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-cyan-100 dark:bg-white/5 border border-cyan-200 dark:border-white/10 text-cyan-800 dark:text-cyan-400">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Automatic Regional Localization ({currencyInfo.name})</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Plans &amp; Instant Top-Ups
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pricing displayed in {currencyInfo.flag} {currencyInfo.name} ({currencyInfo.code}). Supports all international cards, UPI, and global banking.
          </p>
        </div>

        {/* Notices */}
        {successMsg && (
          <div className="max-w-md mx-auto p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono text-center">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="max-w-md mx-auto p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-300 text-xs font-mono text-center">
            {errorMsg}
          </div>
        )}

        {/* Subscriptions Grid */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-mono flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />
            <span>Monthly Subscriptions (Recurring Credits)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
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
                      {formatPrice(plan.priceInr, "INR", false)}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">/ {plan.period}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-cyan-100 dark:bg-cyan-500/10 text-cyan-800 dark:text-cyan-400 text-xs font-mono font-bold">
                    {plan.credits} Credits / month
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{plan.desc}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/10">
                  <button
                    onClick={() => handlePurchase("SUBSCRIPTION", plan)}
                    disabled={loading === plan.id}
                    className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all disabled:opacity-50 shadow-md shadow-cyan-500/20"
                  >
                    {loading === plan.id ? "Opening Gateway..." : `Subscribe ${formatPrice(plan.priceInr, "INR", false)}`}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Packs Grid */}
        <div className="space-y-6 pt-8 border-t border-slate-200 dark:border-white/5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-mono flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
            <span>One-Time Credit Top-Up Packs (Never Expire)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {CREDIT_PACKS.map((pack) => (
              <div
                key={pack.id}
                className="rounded-2xl p-6 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col justify-between space-y-4"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{pack.name}</h3>
                  <div className="text-2xl font-black text-cyan-600 dark:text-cyan-400 font-mono mt-1">
                    {pack.credits} <span className="text-xs text-slate-500 dark:text-slate-400">Credits</span>
                  </div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300 font-mono mt-2">
                    {formatPrice(pack.priceInr, "INR", false)}
                  </p>
                </div>

                <button
                  onClick={() => handlePurchase("CREDIT_PACK", pack)}
                  disabled={loading === pack.id}
                  className="w-full py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 transition-all disabled:opacity-50"
                >
                  {loading === pack.id ? "Opening Gateway..." : `Top Up ${formatPrice(pack.priceInr, "INR", false)}`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
