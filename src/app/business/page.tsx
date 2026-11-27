import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  Briefcase, 
  Cpu, 
  LineChart, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight, 
  Building2, 
  Rocket, 
  ShieldCheck,
  Zap,
  Mail
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'The Smart Business | Enterprise AI Solutions & Growth Agency',
  description: 'Enterprise B2B digital transformation, autonomous multi-agent AI system development, programmatic publisher monetization, and high-performance engineering.',
  alternates: {
    canonical: 'https://thesmartmag.com/business',
  },
};

export default function BusinessPage() {
  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 selection:bg-amber-500 selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0d1321]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-extrabold text-lg text-white">
              THESMARTMAG <span className="text-amber-400">&bull;</span>
            </span>
            <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">Business Solutions</span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-mono">
            <Link href="/" className="text-slate-400 hover:text-white transition-colors">Home Portal</Link>
            <Link href="/services" className="text-slate-400 hover:text-white transition-colors">All Services</Link>
            <a 
              href="https://business.thesmartmag.com" 
              target="_blank" 
              rel="noreferrer" 
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
            >
              <span>business.thesmartmag.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>PORT 3005 &bull; ENTERPRISE B2B ARCHITECTURE & AI AGENCY</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
            Autonomous Enterprise AI & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-400">
              Digital Monetization
            </span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            We architect and deploy custom autonomous multi-agent pipelines, programmatic advertising infrastructure, and high-performance digital commerce engines for ambitious brands and digital publishers.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://business.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/25 flex items-center gap-2 transition-all"
            >
              <span>Explore Business Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/services"
              className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-mono text-xs border border-white/10 transition-all"
            >
              View All Services &rarr;
            </Link>
          </div>
        </div>

        {/* Core Offerings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-amber-500/20">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Autonomous Agent Systems</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Custom multi-agent workflows (Scout, Critic, Publisher, Sizer) that eliminate repetitive business operations, generate high-quality research, and execute autonomously.
            </p>
            <div className="text-xs font-mono text-amber-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> 24/7 Unsupervised Pipeline
            </div>
          </div>

          <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-orange-500/20">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-6">
              <LineChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Programmatic Monetization</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Maximize digital publisher RPMs and eCPMs with unified ad stacks, automated anti-adblock mitigation, affiliate tracking, and payment gateways.
            </p>
            <div className="text-xs font-mono text-orange-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Optimized Revenue Stacks
            </div>
          </div>

          <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-yellow-500/20">
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mb-6">
              <Rocket className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Cloud & Scalable Hosting</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Zero-sleep cloud architectures running on modern enterprise infrastructure with automated SSL, Nginx reverse proxying, and PM2 load distribution.
            </p>
            <div className="text-xs font-mono text-yellow-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> 99.99% Guaranteed Uptime
            </div>
          </div>

        </div>

        {/* Enterprise Inquiries Box */}
        <div className="bg-gradient-to-r from-[#0d1321] via-[#241c10] to-[#0d1321] p-10 rounded-3xl border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider mb-2 block">Direct Consultation</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Scale Your Digital Operations</h2>
            <p className="text-sm text-slate-300 max-w-xl">
              Connect with our enterprise engineering team to audit your software pipelines or deploy autonomous AI multi-agent software.
            </p>
          </div>
          <a
            href="https://business.thesmartmag.com"
            target="_blank"
            rel="noreferrer"
            className="py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all whitespace-nowrap"
          >
            <span>Visit business.thesmartmag.com</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-xs font-mono text-slate-500">
        &copy; 2026 The Smart Mag Business & Enterprise Solutions
      </footer>
    </div>
  );
}
