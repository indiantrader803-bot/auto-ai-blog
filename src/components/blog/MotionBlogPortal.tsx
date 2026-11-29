import React from "react";
import { prisma } from "@/lib/prisma";
import { getAllCatalogArticles } from "@/lib/content/articles";
import ModernMotionBlog, { MotionArticle } from "@/components/blog/ModernMotionBlog";

export default async function MotionBlogPortal() {
  let dbPosts: MotionArticle[] = [];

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
    dbPosts = (rawPosts || []) as MotionArticle[];
  } catch (err: any) {
    console.warn("DB notice (using instant catalog articles fallback):", err?.message || err);
  }

  // Load catalog articles ensuring real articles are ALWAYS displayed even if DB is cold
  const catalogArticles = getAllCatalogArticles();

  const seenSlugs = new Set<string>();
  const allArticles: MotionArticle[] = [];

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
        tags: item.tags,
      });
    }
  }

  return <ModernMotionBlog articles={allArticles} />;
}
