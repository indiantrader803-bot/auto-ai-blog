"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HUB_AI_TOOLS } from "@/lib/hub/toolDefinitions";
import {
  Sparkles,
  Zap,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  CreditCard,
  Lock,
  Sun,
  Moon,
  ExternalLink,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight
} from "lucide-react";

export default function ToolWorkspacePage({ params }: { params: { tool: string } }) {
  const toolSlug = params.tool;
  const tool = HUB_AI_TOOLS[toolSlug];

  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [walletBalance, setWalletBalance] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [guestNotice, setGuestNotice] = useState<string | null>(null);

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

    async function loadWallet() {
      try {
        const res = await fetch("/api/hub/wallet");
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.wallet) {
            setWalletBalance(data.wallet.balance);
          }
        }
      } catch {}
    }
    loadWallet();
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

  if (!tool) {
    return notFound();
  }

  const handleExecute = async () => {
    if (!inputVal.trim()) {
      setErrorMsg("Please enter instructions or paste input text before executing.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setOutput(null);
    setGuestNotice(null);

    try {
      const res = await fetch(`/api/hub/tools/${toolSlug}/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: inputVal }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (res.status === 402 || data.needsTopup) {
          setErrorMsg(data.error || "Insufficient credits. Please top up your wallet.");
        } else {
          setErrorMsg(data.error || "Execution failed. Please retry.");
        }
        return;
      }

      setOutput(data.output);
      if (data.guestNotice) {
        setGuestNotice(data.guestNotice);
      }
      if (typeof data.newBalance === "number") {
        setWalletBalance(data.newBalance);
      }
    } catch (e: any) {
      setErrorMsg(e.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (output) {
      navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const loadExample = (ex: string) => {
    setInputVal(ex);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 selection:bg-cyan-500 selection:text-black">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#070b14]/80 border-b border-slate-200 dark:border-white/10 px-4 sm:px-8 py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/hub"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>{tool.name}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-100 dark:bg-cyan-500/10 text-cyan-800 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20">
                  {tool.badge}
                </span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{tool.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Color Mode Switcher */}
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

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono">
              <span className="text-slate-500 dark:text-slate-400">Wallet:</span>
              <span className="font-bold text-cyan-600 dark:text-cyan-400">
                {walletBalance !== null ? `${walletBalance} Credits` : "Ready"}
              </span>
            </div>

            <Link
              href="/hub/pricing"
              className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-blue-400 hover:scale-105 transition-all shadow-md shadow-cyan-500/20"
            >
              Top Up
            </Link>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        {/* Capability Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-2 flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Directives:
          </span>
          {tool.capabilities.map((cap, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
            >
              {cap}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Input Pane */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Tool Task &amp; Data Input
                </label>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Cost: <strong className="text-cyan-600 dark:text-cyan-400">{tool.creditCost} Credits</strong>
                </span>
              </div>

              <textarea
                rows={13}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={tool.placeholderInput}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-sm font-sans text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 resize-none leading-relaxed transition-colors"
              />

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-mono text-slate-400">
                  {inputVal.length} characters
                </span>
                <button
                  onClick={handleExecute}
                  disabled={loading}
                  className="px-6 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25"
                >
                  {loading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Synthesizing in Cloud...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5" />
                      <span>Run {tool.name}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {guestNotice && (
              <div className="p-3.5 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs flex items-center justify-between">
                <span>{guestNotice}</span>
                <Link href="/vip/register" className="font-bold underline ml-2 shrink-0">
                  Register
                </Link>
              </div>
            )}

            {errorMsg && (
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <div className="space-y-2">
                  <p>{errorMsg}</p>
                  {errorMsg.includes("Insufficient") && (
                    <Link
                      href="/hub/pricing"
                      className="inline-block px-3 py-1 rounded-lg bg-rose-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider"
                    >
                      Top Up Wallet
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Output Pane */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 shadow-sm space-y-4 min-h-[440px] flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Cloud Synthesized Output
                  </label>
                  {output && (
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-mono transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? "Copied" : "Copy Output"}</span>
                    </button>
                  )}
                </div>

                {output ? (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 max-h-[500px] overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-sans">
                    {output}
                  </div>
                ) : (
                  <div className="h-64 flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-200 dark:border-white/10 rounded-xl space-y-3">
                    <Sparkles className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                    <p className="text-xs text-slate-500 max-w-sm">
                      Type or paste your prompt on the left, then click &ldquo;Run {tool.name}&rdquo; to generate cloud intelligence.
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Engine: Cloud Neural Adapter</span>
                <span>Deterministic Zero-Error Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
