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
  Lock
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

  useEffect(() => {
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

  if (!tool) {
    return notFound();
  }

  const handleExecute = async () => {
    if (!inputVal.trim()) {
      setErrorMsg("Please enter text or paste data before executing.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setOutput(null);

    try {
      const res = await fetch(`/api/hub/tools/${toolSlug}/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: inputVal }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (res.status === 401) {
          setErrorMsg("Authentication required. Please sign in or register to execute AI tools.");
        } else if (res.status === 402 || data.needsTopup) {
          setErrorMsg(data.error || "Insufficient credits. Please top up your wallet.");
        } else {
          setErrorMsg(data.error || "Execution failed. Please retry.");
        }
        return;
      }

      setOutput(data.output);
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

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#070b14]/80 border-b border-white/10 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/hub"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>{tool.name}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {tool.badge}
                </span>
              </h1>
              <p className="text-xs text-slate-400 line-clamp-1">{tool.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono">
              <span className="text-slate-400">Wallet:</span>
              <span className="font-bold text-cyan-400">
                {walletBalance !== null ? `${walletBalance} Credits` : "Checking..."}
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
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input Pane */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                Tool Task Input
              </label>
              <span className="text-[11px] font-mono text-slate-400">
                Cost: <strong className="text-cyan-400">{tool.creditCost} Credits</strong>
              </span>
            </div>

            <textarea
              rows={14}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={tool.placeholderInput}
              className="w-full p-4 rounded-xl bg-black/40 border border-white/10 text-sm font-sans text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 resize-none leading-relaxed"
            />

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-mono text-slate-500">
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
                    <span>Processing in Cloud...</span>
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

          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <div className="space-y-2">
                <p>{errorMsg}</p>
                {errorMsg.includes("Insufficient") && (
                  <Link
                    href="/hub/pricing"
                    className="inline-block px-3 py-1 rounded-lg bg-rose-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider"
                  >
                    Purchase Credits Now
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Output Pane */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3 min-h-[440px] flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  Synthesized Output
                </label>
                {output && (
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-mono transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy Output"}</span>
                  </button>
                )}
              </div>

              {output ? (
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 max-h-[500px] overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-slate-200 font-sans">
                  {output}
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/10 rounded-xl space-y-3">
                  <Sparkles className="w-8 h-8 text-slate-600" />
                  <p className="text-xs text-slate-500 max-w-sm">
                    Enter your task instructions or paste text on the left, then click &ldquo;Run {tool.name}&rdquo; to generate output.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/5 text-[11px] font-mono text-slate-500 flex items-center justify-between">
              <span>Cloud Engine: Google Gemini 1.5</span>
              <span>100% Deterministic Guarantee</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
