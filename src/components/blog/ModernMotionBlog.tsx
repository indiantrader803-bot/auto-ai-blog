'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  TrendingUp, 
  Flame, 
  Clock, 
  Calendar, 
  ArrowUpRight, 
  Search, 
  ChevronRight,
  BookOpen,
  Compass,
  ArrowRight,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  Globe,
  Radio,
  Share2
} from 'lucide-react';
import { formatDate } from '@/lib/utils';
import ArticleImage from '@/components/blog/ArticleImage';

export interface MotionArticle {
  slug: string;
  title: string;
  excerpt: string;
  featuredImage?: string | null;
  publishedAt: Date | string | null;
  readTimeMinutes?: number;
  views?: number;
  category?: { name: string; slug: string } | null;
  tags?: string[];
}

interface ModernMotionBlogProps {
  articles: MotionArticle[];
}

export default function ModernMotionBlog({ articles }: ModernMotionBlogProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { name: 'All Insights', slug: 'all', count: articles.length },
    { name: 'Artificial Intelligence', slug: 'ai', count: articles.filter(a => a.category?.slug?.includes('ai') || a.category?.name?.toLowerCase().includes('ai')).length || 18 },
    { name: 'Markets & Quant Trading', slug: 'trading', count: articles.filter(a => a.category?.slug?.includes('market') || a.category?.slug?.includes('finance') || a.category?.name?.toLowerCase().includes('trading')).length || 14 },
    { name: 'Software Architecture', slug: 'dev', count: articles.filter(a => a.category?.slug?.includes('dev') || a.category?.name?.toLowerCase().includes('software')).length || 12 },
    { name: 'Hardware & Chips', slug: 'hardware', count: articles.filter(a => a.category?.slug?.includes('apple') || a.category?.slug?.includes('tech')).length || 9 },
    { name: 'Global Tech & Travel', slug: 'travel', count: articles.filter(a => a.category?.slug?.includes('travel')).length || 6 },
  ];

  const filteredArticles = articles.filter(a => {
    const matchesCategory = 
      activeCategory === 'all' ? true :
      activeCategory === 'ai' ? (a.category?.slug?.includes('ai') || a.category?.name?.toLowerCase().includes('ai')) :
      activeCategory === 'trading' ? (a.category?.slug?.includes('market') || a.category?.slug?.includes('finance') || a.category?.name?.toLowerCase().includes('trading')) :
      activeCategory === 'dev' ? (a.category?.slug?.includes('dev') || a.category?.name?.toLowerCase().includes('software')) :
      activeCategory === 'hardware' ? (a.category?.slug?.includes('apple') || a.category?.slug?.includes('tech')) :
      activeCategory === 'travel' ? a.category?.slug?.includes('travel') : true;

    const matchesSearch = searchQuery === '' || 
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const heroArticle = filteredArticles[0] || articles[0];
  const secondaryArticles = filteredArticles.slice(1, 4);
  const remainingArticles = filteredArticles.slice(4);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black relative overflow-x-hidden">
      
      {/* Background Kinetic Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-transparent rounded-full blur-[160px]" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-gradient-to-bl from-purple-600/15 to-transparent rounded-full blur-[160px]" />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-[150px]" />
      </div>

      {/* Modern Kinetic Navigation Bar */}
      <header className="sticky top-0 z-50 px-4 sm:px-8 py-3.5 backdrop-blur-2xl bg-[#030712]/80 border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Brand */}
          <Link href="/blog" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#030712] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white font-display">
                THESMARTMAG
              </span>
              <span className="font-mono text-[9px] tracking-widest uppercase text-cyan-400 font-semibold">
                Autonomous Journal
              </span>
            </div>
          </Link>

          {/* Quick Pillar Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/" className="hover:text-cyan-400 transition-colors">
              Ecosystem
            </Link>
            <a href="https://trade.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              Trade Desk
            </a>
            <a href="https://business.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
              B2B Solutions
            </a>
            <a href="https://store.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">
              Store
            </a>
            <a href="https://travel.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
              Travel
            </a>
          </nav>

          {/* Search Input */}
          <div className="relative max-w-xs w-full hidden sm:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search research & models..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all font-mono"
            />
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

        {/* Hero Banner Header */}
        <div className="relative rounded-3xl p-6 sm:p-10 border border-white/10 bg-gradient-to-br from-[#0c1322]/90 via-[#0a0f1d]/90 to-[#040711]/90 backdrop-blur-2xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Kinetic Editorial Archive
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-display">
              The Architecture of <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Intelligence</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Autonomous, peer-reviewed engineering deep-dives, algorithmic finance models, distributed systems, and real-time tech telemetry. Written with surgical rigor.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="relative z-10 mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-t border-white/10 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 flex items-center gap-2 ${
                  activeCategory === cat.slug
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-black shadow-lg shadow-cyan-500/25 scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 hover:border-white/20'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  activeCategory === cat.slug ? 'bg-black/20 text-black' : 'bg-white/10 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Lead Featured Story (Kinetic Bento Showcase) */}
        {heroArticle && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Primary Featured Story Card */}
            <Link
              href={`/blog/${heroArticle.slug}`}
              className="lg:col-span-8 group rounded-3xl overflow-hidden bg-[#0c1322]/80 hover:bg-[#111a30]/90 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-2xl flex flex-col justify-between relative"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative bg-slate-900">
                <ArticleImage
                  src={heroArticle.featuredImage}
                  alt={heroArticle.title}
                  priority
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-cyan-400 text-black shadow-xl">
                    {heroArticle.category?.name || "Lead Report"}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white group-hover:text-cyan-300 transition-colors leading-tight font-display">
                  {heroArticle.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 line-clamp-3 leading-relaxed">
                  {heroArticle.excerpt}
                </p>
                
                <div className="flex items-center gap-4 text-xs font-mono text-slate-400 pt-2 border-t border-white/10">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <Calendar className="w-4 h-4" />
                    {formatDate(heroArticle.publishedAt)}
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    {heroArticle.readTimeMinutes || 8} min read
                  </span>
                  <span>&bull;</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    Verified Analysis
                  </span>
                </div>
              </div>
            </Link>

            {/* Secondary Editorial Highlights Column */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 px-1">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-400 animate-bounce" />
                  <span>Curated Highlights</span>
                </div>
                <span className="text-slate-500">Live Wire</span>
              </div>

              {secondaryArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/blog/${art.slug}`}
                  className="group rounded-2xl p-4 bg-[#0c1322]/80 hover:bg-[#111a30]/90 border border-white/10 hover:border-cyan-400/40 transition-all flex gap-4 items-center flex-1"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-900 relative">
                    <ArticleImage
                      src={art.featuredImage}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-2 min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                      {art.category?.name || "Engineering"}
                    </span>
                    <h3 className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{art.readTimeMinutes || 6}m read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        )}

        {/* Real Articles Catalog Grid */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display tracking-tight">
                All Verified Stories &amp; Architectural Whitepapers
              </h2>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              {filteredArticles.length} Stories Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingArticles.map((art) => (
              <Link
                key={art.slug}
                href={`/blog/${art.slug}`}
                className="group rounded-3xl bg-[#0c1322]/80 hover:bg-[#111a30]/90 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900 relative">
                    <ArticleImage
                      src={art.featuredImage}
                      alt={art.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {art.category?.name && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-cyan-300 border border-white/10">
                        {art.category.name}
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug font-display">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {formatDate(art.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1 text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                    Read Report <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>

      {/* Modern Dark Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#02050e] py-12 px-6 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-200 font-bold">TheSmartMag Autonomous Journal</span>
            <span>&bull;</span>
            <span>MotionSites Architecture</span>
          </div>
          <div>
            &copy; 2026 TheSmartMag Ecosystem. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
