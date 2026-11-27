import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  TrendingUp, 
  BarChart3, 
  ShieldAlert, 
  Activity, 
  Cpu, 
  ArrowUpRight, 
  Check, 
  Layers, 
  Zap,
  Globe2,
  DollarSign,
  Lock
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'The Smart Trade | Quantitative Trading Desk & Perpetual Analytics',
  description: 'High-frequency algorithmic trading analytics, real-time perpetual funding monitors, and risk sizing engine for Hyperliquid and decentralized derivatives.',
  alternates: {
    canonical: 'https://thesmartmag.com/trade',
  },
};

export default function TradePage() {
  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 selection:bg-emerald-500 selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0d1321]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-extrabold text-lg text-white">
              THESMARTMAG <span className="text-emerald-400">&bull;</span>
            </span>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Trade Desk</span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-mono">
            <Link href="/" className="text-slate-400 hover:text-white transition-colors">Home Portal</Link>
            <Link href="/services" className="text-slate-400 hover:text-white transition-colors">All Services</Link>
            <a 
              href="https://trade.thesmartmag.com" 
              target="_blank" 
              rel="noreferrer" 
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
            >
              <span>trade.thesmartmag.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Hero */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-4">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>PORT 3004 &bull; LIVE DECENTRALIZED DERIVATIVES INFRASTRUCTURE</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
            Institutional Quantitative <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              Perpetual Trading Desk
            </span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Engineered exclusively for perpetual contracts and on-chain order books, Smart Trade combines real-time WebSocket depth telemetry, strict mathematical risk manager veto rules, and automated arbitrage strategies.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://trade.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all"
            >
              <span>Launch Live Trading Desk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/services"
              className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-mono text-xs border border-white/10 transition-all"
            >
              Browse All Services &rarr;
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-emerald-500/20">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Automated Risk Limits</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Our automated risk manager enforces hard position sizing limits, stop-loss validations, and account drawdowns before any order reaches the exchange.
            </p>
            <div className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Fail-Safe Execution Protocol
            </div>
          </div>

          <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-teal-500/20">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Live Order Book Depth</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Real-time level 2 order book streaming over low-latency WebSockets. Monitor liquidity imbalances, whale walls, and slippage curves live.
            </p>
            <div className="text-xs font-mono text-teal-400 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Sub-50ms Feed Ingestion
            </div>
          </div>

          <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/20">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Funding Rate Arbitrage</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Predictive APR scans across perpetual pairs. Identify yield discrepancies, delta-neutral hedging setups, and historical fee curves.
            </p>
            <div className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Hourly Epoch Projections
            </div>
          </div>

        </div>

        {/* Live CTA Box */}
        <div className="bg-gradient-to-r from-[#0d1321] via-[#10241e] to-[#0d1321] p-10 rounded-3xl border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-2 block">Standalone Portal Access</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Access the Trade Desk Interface</h2>
            <p className="text-sm text-slate-300 max-w-xl">
              Connect your decentralized wallet or explore public liquidity analytics on our dedicated trading subdomain.
            </p>
          </div>
          <a
            href="https://trade.thesmartmag.com"
            target="_blank"
            rel="noreferrer"
            className="py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all whitespace-nowrap"
          >
            <span>Open trade.thesmartmag.com</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-xs font-mono text-slate-500">
        &copy; 2026 The Smart Mag Trade Desk &bull; Quantitative Financial Systems
      </footer>
    </div>
  );
}
