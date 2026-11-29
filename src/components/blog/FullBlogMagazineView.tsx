import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PostCard from "@/components/blog/PostCard";
import SmartHeroGrid from "@/components/blog/SmartHeroGrid";
import TrendingBar from "@/components/blog/TrendingBar";
import ReviewSection from "@/components/blog/ReviewSection";
import DualCategoryBento from "@/components/blog/DualCategoryBento";
import VideoShowcase from "@/components/blog/VideoShowcase";
import SocialSidebar from "@/components/blog/SocialSidebar";
import AdBanner from "@/components/monetization/AdBanner";
import NewsletterBanner from "@/components/monetization/NewsletterBanner";
import AmazonAffiliateShowcase from "@/components/monetization/AmazonAffiliateShowcase";
import MonetagBanner from "@/components/ads/MonetagBanner";
import { Sparkles, TrendingUp, Compass, Flame, ArrowRight, Zap, Award, Layers, MessageSquare } from "lucide-react";
import { getAllCatalogArticles } from "@/lib/content/articles";

export default async function FullBlogMagazineView() {
  let dbPosts: any[] = [];
  let categories: any[] = [];

  try {
    const [postsData, catsData] = await Promise.race([
      Promise.all([
        prisma.post.findMany({
          where: { status: "PUBLISHED" },
          orderBy: { publishedAt: "desc" },
          take: 24,
          select: {
            id: true,
            title: true,
            slug: true,
            excerpt: true,
            featuredImage: true,
            imageAlt: true,
            readTimeMinutes: true,
            views: true,
            publishedAt: true,
            category: {
              select: {
                name: true,
                slug: true,
                color: true,
              },
            },
          },
        }),
        prisma.category.findMany({
          include: {
            _count: {
              select: { posts: true },
            },
          },
          take: 8,
        }),
      ]),
      new Promise<[null, null]>((_, reject) =>
        setTimeout(() => reject(new Error("Build homepage DB fetch timeout (2.5s)")), 2500)
      ),
    ]);
    dbPosts = postsData || [];
    categories = catsData || [];
  } catch (err: any) {
    console.warn("Database notice:", err.message);
  }

  const allCatalog = getAllCatalogArticles();

  const seenSlugs = new Set<string>();
  const dbList: any[] = [];
  const catalogList: any[] = [];

  for (const p of dbPosts) {
    if (!seenSlugs.has(p.slug)) {
      seenSlugs.add(p.slug);
      dbList.push(p);
    }
  }

  for (const c of allCatalog) {
    if (!seenSlugs.has(c.slug)) {
      seenSlugs.add(c.slug);
      catalogList.push(c);
    }
  }

  const sortedDb = dbList.sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());
  const sortedCatalog = catalogList.sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());

  const displayPosts = [...sortedDb, ...sortedCatalog];

  const featuredPost = displayPosts[0];
  const subFeaturedPosts = displayPosts.slice(1, 4);
  const trendingPosts = displayPosts.slice().sort((a, b) => (b.views || 0) - (a.views || 0));
  const recentPosts = displayPosts.slice(4);

  const aiCategoryPosts = displayPosts.filter(
    (p) => p.category?.slug === "artificial-intelligence" || p.category?.name?.includes("AI")
  );
  const devCategoryPosts = displayPosts.filter(
    (p) => p.category?.slug === "development-and-engineering" || p.category?.name?.includes("Engineering")
  );

  const cat1 = {
    name: "Artificial Intelligence & LLMs",
    slug: "artificial-intelligence",
    posts: aiCategoryPosts.length > 0 ? aiCategoryPosts : displayPosts.slice(0, 4),
  };

  const cat2 = {
    name: "Software & Cloud Engineering",
    slug: "development-and-engineering",
    posts: devCategoryPosts.length > 0 ? devCategoryPosts : displayPosts.slice(2, 6),
  };

  const hotNavCategories = [
    { name: "🇮🇳 Indian Markets", slug: "indian-markets", isHot: true },
    { name: "🇺🇸 US Markets", slug: "us-markets", isHot: true },
    { name: "Forex (USD/INR)", slug: "forex-and-currencies", isHot: true },
    { name: "Commodities", slug: "commodities", isHot: true },
    { name: "AI & Tech", slug: "artificial-intelligence", isHot: true },
    { name: "Software Eng", slug: "development-and-engineering", isHot: false },
    { name: "Telecom & 5G", slug: "telecom-and-connectivity", isHot: false },
  ];

  const editorialChannels = [
    { id: "1", name: "🇮🇳 Indian Markets", slug: "indian-markets", count: displayPosts.filter(p => p.category?.slug === "indian-markets").length || 6 },
    { id: "2", name: "🇺🇸 US Markets", slug: "us-markets", count: displayPosts.filter(p => p.category?.slug === "us-markets").length || 5 },
    { id: "3", name: "Forex (USD/INR)", slug: "forex-and-currencies", count: displayPosts.filter(p => p.category?.slug === "forex-and-currencies").length || 4 },
    { id: "4", name: "Commodities (Gold/Crude)", slug: "commodities", count: displayPosts.filter(p => p.category?.slug === "commodities").length || 5 },
    { id: "5", name: "Artificial Intelligence", slug: "artificial-intelligence", count: displayPosts.filter(p => p.category?.slug === "artificial-intelligence").length || 18 },
    { id: "6", name: "Software & Cloud", slug: "development-and-engineering", count: displayPosts.filter(p => p.category?.slug === "development-and-engineering").length || 14 },
    { id: "7", name: "Telecom & 5G", slug: "telecom-and-connectivity", count: displayPosts.filter(p => p.category?.slug === "telecom-and-connectivity").length || 12 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <Navbar
        hotTopicPost={{
          title: featuredPost?.title || "Nifty 50 & Sensex Technical Outlook: FII Inflows & Key Breakout Levels",
          slug: featuredPost?.slug || "nifty-50-sensex-record-highs-fii-dii-liquidity-breakout",
        }}
        trendingCategories={hotNavCategories}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="sr-only">The Smart Blog — AI, Technology, Finance &amp; Markets</h1>

        <AdBanner slot="home-smartmag-top" className="mb-8" />

        <SmartHeroGrid featured={featuredPost} subFeatured={subFeaturedPosts} />

        <div className="my-8">
          <MonetagBanner zoneId="11880195" slotType="homepage" className="w-full" />
        </div>

        <TrendingBar posts={trendingPosts} />

        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              <Compass className="w-4 h-4 text-indigo-600" />
              <span>Explore Editorial Channels</span>
            </div>
            <span className="text-xs text-slate-400 font-medium">Curated 24/7 by Autonomous AI Swarm</span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-2xl text-xs font-bold bg-indigo-600 text-white shadow-md shadow-indigo-500/20 shrink-0"
            >
              All Channels
            </Link>
            {editorialChannels.map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.slug}`}
                className="px-5 py-2.5 rounded-2xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shrink-0 flex items-center gap-2 shadow-sm"
              >
                <span>{c.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-mono">
                  {c.count}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 border border-indigo-500/30 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-500/20 pb-6 relative z-10">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Featured Tech &amp; AI Intelligence
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-serif tracking-tight">
                Curated AI Engines, Travel &amp; Tech Guides
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Explore our benchmarks, hardware reviews, open-weight deployment blueprints, and personalized travel guides.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 flex-wrap">
              <Link
                href="/best-ai-tools"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 active:scale-95"
              >
                <span>Explore AI Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/travel"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all"
              >
                <span>Travel Hub</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-14">
          <DualCategoryBento category1={cat1} category2={cat2} />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-5 bg-indigo-600 rounded-full" />
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-serif">
                  Latest Research &amp; Deep-Dives
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Updated Continuously
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recentPosts.map((post: any, idx: number) => (
                <PostCard key={post.slug || idx} post={post} />
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <SocialSidebar
              trendingPosts={trendingPosts}
              recentPosts={displayPosts}
              categories={categories}
            />

            <div className="sticky top-20 space-y-8">
              <AdBanner slot="home-sidebar-sticky" />
              <NewsletterBanner />
            </div>
          </aside>
        </div>

        <section aria-label="Amazon Hardware Picks" className="my-12">
          <AmazonAffiliateShowcase />
        </section>

        <ReviewSection posts={displayPosts} />

        <div className="my-10">
          <MonetagBanner zoneId="11880195" slotType="homepage" className="w-full" />
        </div>

        <VideoShowcase />
      </main>

      <Footer />
    </div>
  );
}
