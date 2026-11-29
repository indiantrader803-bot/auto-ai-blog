import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  Boxes, 
  TrendingUp, 
  Briefcase, 
  Newspaper, 
  ShoppingCart, 
  Compass, 
  ArrowUpRight, 
  ShieldCheck, 
  Zap, 
  Globe2, 
  CheckCircle2,
  Server,
  Layers,
  ArrowRight,
  Wrench
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Services & Ecosystem Hubs | The Smart Mag',
  description: 'Explore the full spectrum of services operated under The Smart Mag: Quantitative Trading, Enterprise B2B Agency, AI Tech Journalism, Dropshipping, and Global Travel.',
  alternates: {
    canonical: 'https://thesmartmag.com/services',
  },
};

export default function ServicesPage() {
  const services = [
    {
      id: 'tools',
      title: 'SmartMag AI Hub & Tools',
      subdomain: 'tools.thesmartmag.com',
      badge: 'Cloud AI Suite',
      badgeColor: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
      icon: Wrench,
      iconColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      description: 'Unified commercial AI workspace featuring 8 real cloud AI tools for documents, creative writing, image processing, spreadsheets, audio transcription, trading intelligence, and automation.',
      features: [
        '8 production cloud AI productivity tools',
        'Instant trial execution with credit wallet system',
        'Multi-currency Razorpay billing in INR, USD, EUR, GBP',
        'Full Light & Dark theme responsive workspace'
      ],
      link: 'https://tools.thesmartmag.com',
      localLink: 'https://tools.thesmartmag.com',
      cta: 'Explore AI Tools'
    },
    {
      id: 'trade',
      title: 'Smart Trade Desk',
      subdomain: 'trade.thesmartmag.com',
      badge: 'Quantitative Trading',
      badgeColor: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10',
      icon: TrendingUp,
      iconColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      description: 'Algorithmic perpetual futures trading engine integrated with Hyperliquid, live order book telemetry, and automated risk sizing.',
      features: [
        'Real-time WebSocket market data feeds',
        'Fail-safe risk limits and sizing veto rules',
        'Zero-latency perpetual funding arbitrage scans',
        'Direct API integration with self-custodial wallets'
      ],
      link: 'https://trade.thesmartmag.com',
      localLink: '/trade',
      cta: 'Launch Trade Desk'
    },
    {
      id: 'business',
      title: 'Smart Business & Enterprise',
      subdomain: 'business.thesmartmag.com',
      badge: 'B2B & AI Solutions',
      badgeColor: 'border-amber-500/30 text-amber-300 bg-amber-500/10',
      icon: Briefcase,
      iconColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      description: 'Enterprise AI multi-agent software engineering, programmatic media monetization, and full-stack digital transformation consulting.',
      features: [
        'Autonomous multi-agent system architecture',
        'Programmatic ad tech and publisher revenue scaling',
        'Custom Next.js & Oracle Cloud enterprise deployments',
        'B2B growth automation and conversion engineering'
      ],
      link: 'https://business.thesmartmag.com',
      localLink: '/business',
      cta: 'Explore B2B Solutions'
    },
    {
      id: 'blog',
      title: 'The Smart Blog',
      subdomain: 'blog.thesmartmag.com',
      badge: 'Tech Journalism',
      badgeColor: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
      icon: Newspaper,
      iconColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      description: 'Autonomous AI technology magazine delivering deep-dive investigative journalism, breakdown reports, and peer-reviewed tech analysis.',
      features: [
        '16-hour automated Scout & Critic publishing cadence',
        'Fail-closed editorial quality gate scoring (>=88/100)',
        'Full indexing by AI search engines (OAI, Perplexity, Google)',
        'Synthesized research from academic papers and live market sources'
      ],
      link: 'https://blog.thesmartmag.com',
      localLink: 'https://blog.thesmartmag.com',
      cta: 'Read Technology News'
    },
    {
      id: 'store',
      title: 'The Smart Store',
      subdomain: 'store.thesmartmag.com',
      badge: 'E-Commerce & Merch',
      badgeColor: 'border-purple-500/30 text-purple-300 bg-purple-500/10',
      icon: ShoppingCart,
      iconColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
      description: 'Curated lifestyle merchandise and gadgets with automated dropshipping order fulfillment and direct instant Razorpay payment settlement.',
      features: [
        '1-step guest checkout without account friction',
        'CJ Dropshipping automated supplier fulfillment',
        'Direct bank settlement via authenticated Razorpay API',
        'Real YouTube unboxing reviews and verified buyer signals'
      ],
      link: 'https://store.thesmartmag.com',
      localLink: 'https://store.thesmartmag.com',
      cta: 'Visit Online Store'
    },
    {
      id: 'travel',
      title: 'Smart Travel Portal',
      subdomain: 'travel.thesmartmag.com',
      badge: 'Global Travel Engine',
      badgeColor: 'border-blue-500/30 text-blue-300 bg-blue-500/10',
      icon: Compass,
      iconColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      description: 'Global hotel, flight, and tour aggregator with high-converting booking widgets and AI-powered personalized itinerary recommendations.',
      features: [
        'Live flight and hotel search across 100+ booking engines',
        'Automated affiliate conversion tracking and commission routing',
        'Interactive city guides and AI itinerary planners',
        'Best-price flight alerts and seasonal destination deals'
      ],
      link: 'https://travel.thesmartmag.com',
      localLink: 'https://travel.thesmartmag.com',
      cta: 'Book Flights & Hotels'
    }
  ];

  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#0d1321]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-extrabold text-lg text-white">
              THESMARTMAG <span className="text-cyan-400">&bull;</span>
            </span>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Services Directory</span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-mono">
            <Link href="/" className="text-slate-400 hover:text-white transition-colors">Home Portal</Link>
            <Link href="/trade" className="text-emerald-400 hover:underline">Trade Desk</Link>
            <Link href="/business" className="text-amber-400 hover:underline">Business B2B</Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Page Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Server className="w-3.5 h-3.5" />
            <span>ORACLE CLOUD AMPERE MULTI-TENANT ARCHITECTURE</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Our Ecosystem & Autonomous Services
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Every service operates in an isolated environment with dedicated port mapping, high-speed reverse proxy routing, and independent 24/7 PM2 process management.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div 
                key={s.id} 
                className="bg-[#0d1321]/70 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between group"
              >
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${s.iconColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${s.badgeColor}`}>
                        {s.badge}
                      </span>
                      <h2 className="text-2xl font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors">
                        {s.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm font-mono text-cyan-400">{s.subdomain}</p>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
                    {s.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-400 pt-2">
                    {s.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-48">
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-black flex items-center justify-center gap-2 transition-all text-center shadow-lg shadow-cyan-500/20"
                  >
                    <span>{s.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {s.localLink.startsWith('/') && (
                    <Link
                      href={s.localLink}
                      className="py-2.5 px-4 rounded-xl font-mono text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 text-center transition-all"
                    >
                      Learn More
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Back to Home CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs border border-white/10 transition-all"
          >
            &larr; Return to 3D Main Corporate Portal
          </Link>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-xs font-mono text-slate-500">
        &copy; 2026 The Smart Mag Multi-Service Infrastructure &bull; All Subdomains Isolated
      </footer>
    </div>
  );
}
