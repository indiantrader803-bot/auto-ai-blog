import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getAllCatalogArticles } from "@/lib/content/articles";
import { DESTINATIONS_DATA } from "@/lib/travel/destinationsData";
import { APPLE_PRODUCTS } from "@/data/appleData";
import { HUB_AI_TOOLS } from "@/lib/hub/toolDefinitions";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://thesmartmag.com"
  ).replace(/\/$/, "");

  let dbPosts: any[] = [];
  let dbCategories: any[] = [];

  try {
    const [posts, cats] = await Promise.all([
      prisma.post.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true, publishedAt: true },
        take: 1500,
        orderBy: { publishedAt: "desc" },
      }),
      prisma.category.findMany({
        select: { slug: true, createdAt: true },
      }),
    ]);
    dbPosts = posts || [];
    dbCategories = cats || [];
  } catch (e) {
    console.warn("Sitemap DB fetch notice:", e);
  }

  // Articles from DB + Catalog
  const catalog = getAllCatalogArticles();
  const postSlugs = new Set<string>();

  const postEntries: MetadataRoute.Sitemap = [];

  // 1. Add DB posts
  for (const post of dbPosts) {
    postSlugs.add(post.slug);
    postEntries.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    });
  }

  // 2. Add Catalog articles if not duplicate
  for (const article of catalog) {
    if (!postSlugs.has(article.slug)) {
      postSlugs.add(article.slug);
      postEntries.push({
        url: `${baseUrl}/blog/${article.slug}`,
        lastModified: new Date(article.publishedAt),
        changeFrequency: "daily",
        priority: 0.9,
      });
    }
  }

  // Categories
  const categorySlugs = new Set<string>([
    "technology",
    "artificial-intelligence",
    "festivals-and-culture",
    "travel-and-expeditions",
    "finance-and-markets",
    "development-and-engineering",
    "tech-and-gadgets",
    "commodities",
    "indian-markets",
    "telecom-and-connectivity",
    "gaming-and-platforms",
    "animation-and-cinema",
    "web-development",
    "productivity-and-workflow",
  ]);

  for (const cat of dbCategories) {
    categorySlugs.add(cat.slug);
  }

  const categoryEntries: MetadataRoute.Sitemap = Array.from(categorySlugs).map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  // Tools Subdomain Entries (tools.thesmartmag.com & all 8 AI Tools)
  const aiToolsEntries: MetadataRoute.Sitemap = [
    {
      url: "https://tools.thesmartmag.com",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.98,
    },
    {
      url: "https://tools.thesmartmag.com/pricing",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...Object.values(HUB_AI_TOOLS).map((tool) => ({
      url: `https://tools.thesmartmag.com/tools/${tool.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.95,
    })),
  ];

  // Static Pages (Strictly canonical to thesmartmag.com, no duplicate subdomains)
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "always",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/hub`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/apple`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/apple/iphone-18`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/apple/iphone-18-pro-max-review`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/apple/iphone-18-vs-iphone-17-pro-max`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/apple/macbook`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apple/ipad`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apple/apple-watch`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apple/airpods`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apple/deals`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/apple/accessories`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.92,
    },
    // Individual Apple product deep-dive pages (dynamic [slug] routes)
    ...APPLE_PRODUCTS.map(
      (p): MetadataRoute.Sitemap[number] => ({
        url: `${baseUrl}/apple/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.95,
      })
    ),
    
    {
      url: `${baseUrl}/travel`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/trade`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/business`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    
    {
      url: `${baseUrl}/best-ai-tools`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/vip`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/community`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/store`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const travelEntries: MetadataRoute.Sitemap = Object.keys(DESTINATIONS_DATA).map((slug) => ({
    url: `${baseUrl}/travel/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.88,
  }));

  return [...staticPages, ...aiToolsEntries, ...travelEntries, ...categoryEntries, ...postEntries];
}
