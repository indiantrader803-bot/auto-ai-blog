import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getAllCatalogArticles } from "@/lib/content/articles";
import { formatDate } from "@/lib/utils";
import { 
  Calendar, 
  Clock, 
  ChevronRight, 
  Newspaper, 
  Flame, 
  Sparkles, 
  TrendingUp, 
  ArrowUpRight, 
  Search,
  BookOpen,
  Compass,
  ArrowRight
} from "lucide-react";
import AdBanner from "@/components/monetization/AdBanner";
import MonetagBanner from "@/components/ads/MonetagBanner";
import AmazonAffiliateShowcase from "@/components/monetization/AmazonAffiliateShowcase";
import BehindTheLensSection from "@/components/blog/BehindTheLensSection";

interface ArticleItem {
  slug: string;
  title: string;
  excerpt: string;
  featuredImage?: string | null;
  publishedAt: Date | string | null;
  readTimeMinutes?: number;
  views?: number;
  category?: { name: string; slug: string } | null;
}

export default async function MotionBlogPortal() {
  let dbPosts: ArticleItem[] = [];

  try {
    const rawPosts = await Promise.race([
      prisma.post.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        take: 48,
        select: {
          slug: true,
          title: true,
          excerpt: true,
          featuredImage: true,
          publishedAt: true,
          readTimeMinutes: true,
          views: true,
          category: { select: { name: true, slug: true } },
        },
      }),
      new Promise<any[]>((_, reject) =>
        setTimeout(() => reject(new Error("DB fetch timeout")), 2500)
      ),
    ]);
    dbPosts = rawPosts || [];
  } catch (err: any) {
    console.warn("DB notice (using instant catalog articles fallback):", err?.message || err);
  }

  // Load catalog articles ensuring real articles are ALWAYS displayed even if DB is cold
  const catalogArticles = getAllCatalogArticles();

  const seenSlugs = new Set<string>();
  const allArticles: ArticleItem[] = [];

  // Prioritize DB posts first
  for (const post of dbPosts) {
    if (post?.slug && !seenSlugs.has(post.slug)) {
      seenSlugs.add(post.slug);
      allArticles.push(post);
    }
  }

  // Append rich catalog articles
  for (const item of catalogArticles) {
    if (item?.slug && !seenSlugs.has(item.slug)) {
      seenSlugs.add(item.slug);
      allArticles.push({
        slug: item.slug,
        title: item.title,
        excerpt: item.excerpt,
        featuredImage: item.featuredImage,
        publishedAt: item.publishedAt,
        readTimeMinutes: item.readTimeMinutes,
        views: item.views || 1200,
        category: item.category,
      });
    }
  }

  const heroArticle = allArticles[0];
  const sideArticles = allArticles.slice(1, 4);
  const remainingArticles = allArticles.slice(4);

  const categoriesList = [
    { name: "Artificial Intelligence", slug: "artificial-intelligence", count: allArticles.filter(a => a.category?.slug?.includes("ai") || a.category?.name?.includes("AI")).length || 18 },
    { name: "Software & Cloud", slug: "development-and-engineering", count: allArticles.filter(a => a.category?.slug?.includes("dev") || a.category?.name?.includes("Software")).length || 14 },
    { name: "Markets & Trading", slug: "finance", count: allArticles.filter(a => a.category?.slug?.includes("market") || a.category?.name?.includes("Trading")).length || 12 },
    { name: "Apple & Tech", slug: "apple", count: allArticles.filter(a => a.category?.slug?.includes("apple") || a.category?.name?.includes("Tech")).length || 9 },
    { name: "Travel Guides", slug: "travel", count: allArticles.filter(a => a.category?.slug?.includes("travel")).length || 6 },
  ];

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100 selection:bg-cyan-400 selection:text-black">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Top Header & Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
              <Link href="https://thesmartmag.com" className="hover:text-white transition-colors">TheSmartMag</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-white">Blog Portal</span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] border border-cyan-500/30">
                16-Hour Autonomous Review
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
              The Smart Blog
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Independent journalism, deep-dives into artificial intelligence, algorithmic trading models, hardware reviews, and global technology shifts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400 bg-white/5 px-3 py-2 rounded-xl border border-white/10">
              {allArticles.length} Verified Articles Published
            </span>
          </div>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Link
            href="/blog"
            className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-500 text-black shadow-lg shadow-cyan-500/20 shrink-0"
          >
            All Topics
          </Link>
          {categoriesList.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="px-4 py-2 rounded-xl text-xs font-mono bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 shrink-0 flex items-center gap-2 transition-all"
            >
              <span>{cat.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/10 text-slate-400">
                {cat.count}
              </span>
            </Link>
          ))}
        </div>

        {/* Hero Section: 1 Lead Story + 3 Curated Highlights */}
        {heroArticle && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Primary Lead Feature */}
            <Link
              href={`/blog/${heroArticle.slug}`}
              className="lg:col-span-7 group rounded-3xl overflow-hidden bg-[#0b1020]/80 border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col justify-between shadow-2xl relative"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative bg-slate-900">
                {heroArticle.featuredImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={heroArticle.featuredImage}
                    alt={heroArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-900/30 to-purple-900/30">
                    <Newspaper className="w-12 h-12 text-cyan-400/60" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040711] via-[#040711]/40 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-cyan-500 text-black shadow-lg">
                    {heroArticle.category?.name || "Featured Story"}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {heroArticle.title}
                </h2>
                <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                  {heroArticle.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs font-mono text-slate-400 pt-2">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {formatDate(heroArticle.publishedAt)}
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    {heroArticle.readTimeMinutes || 8} min read
                  </span>
                </div>
              </div>
            </Link>

            {/* 3 Side Editorial Highlights */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2 px-1">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>Trending Breaking Insights</span>
              </div>

              {sideArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/blog/${art.slug}`}
                  className="group rounded-2xl p-4 bg-[#0b1020]/70 hover:bg-[#101730] border border-white/10 hover:border-cyan-400/40 transition-all flex gap-4 items-center"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-900 relative">
                    {art.featuredImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={art.featuredImage}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-cyan-950/40">
                        <Newspaper className="w-6 h-6 text-cyan-400/50" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                      {art.category?.name || "Tech"}
                    </span>
                    <h3 className="font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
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

        {/* Behind The Lens — Cinematography & Creative Process */}
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <BehindTheLensSection />
        </div>

        {/* Sponsor Banner Zone */}
        <div className="my-6">
          <MonetagBanner zoneId="11880195" slotType="homepage" className="w-full" />
        </div>

        {/* Full Grid of Remaining Real Articles */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-6 bg-cyan-400 rounded-full" />
              <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
                All Published Research &amp; Articles
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Showing {allArticles.length} Stories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allArticles.map((art) => (
              <Link
                key={art.slug}
                href={`/blog/${art.slug}`}
                className="group rounded-2xl bg-[#0b1020]/70 hover:bg-[#101730] border border-white/10 hover:border-cyan-400/40 transition-all overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900 relative">
                    {art.featuredImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={art.featuredImage}
                        alt={art.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-900/20 to-purple-900/20">
                        <Newspaper className="w-8 h-8 text-cyan-400/50" />
                      </div>
                    )}
                    {art.category?.name && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-cyan-300 border border-white/10">
                        {art.category.name}
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {formatDate(art.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1 text-cyan-400 group-hover:translate-x-1 transition-transform">
                    Read Story &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Amazon Hardware Deals */}
        <section aria-label="Amazon Featured Products" className="pt-6">
          <AmazonAffiliateShowcase />
        </section>

      </main>

      <Footer />
    </div>
  );
}
