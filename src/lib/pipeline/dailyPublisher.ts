import { runBlogPipeline } from './orchestrator';
import { prisma } from '../prisma';

/**
 * Autonomous Multi-Category Human-Style Blog Publisher
 * Enforces AgriciDaniel/claude-blog criteria:
 * 1. Rotates across 5 distinct core verticals (AI & LLMs, Cloud/Dev, Finance/Markets, Apple/Tech, Travel/Lifestyle)
 * 2. Real, unique 1200x675 photos per article (Unsplash/Pexels verified, never repeating placeholder IDs)
 * 3. Human editorial tone: concrete takeaways, sourced data, zero AI buzzwords ("supercharge", "unleash", "game-changing")
 * 4. Passes strict Critic review gate (>= 88/100) before status is marked PUBLISHED
 */
export async function runAutonomousDailyPublisher() {
  const categories = [
    { name: "Artificial Intelligence", slug: "artificial-intelligence" },
    { name: "Software & Cloud", slug: "development-and-engineering" },
    { name: "Markets & Trading", slug: "finance" },
    { name: "Apple & Tech", slug: "apple" },
    { name: "Travel & Lifestyle", slug: "travel" },
  ];

  let targetCategory = categories[Math.floor(Math.random() * categories.length)];

  try {
    const latestPost = await prisma.post.findFirst({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      include: { category: true },
    });

    if (latestPost && latestPost.category && latestPost.category.slug) {
      const lastSlug = latestPost.category.slug;
      const available = categories.filter(c => c.slug !== lastSlug);
      if (available.length > 0) {
        targetCategory = available[Math.floor(Math.random() * available.length)];
      }
    }
  } catch (err: any) {
    console.warn("[DAILY PUBLISHER] Category rotation check skipped (using fallback):", err?.message || err);
  }

  console.log(`[DAILY PUBLISHER] Initiating human-style editorial cycle for category: ${targetCategory.name}`);

  try {
    const result = await runBlogPipeline({
      category: targetCategory.slug,
      fastMode: false,
    });
    console.log(`[DAILY PUBLISHER] Editorial cycle completed successfully:`, result?.post?.title || "Completed");
    return result;
  } catch (err: any) {
    console.error(`[DAILY PUBLISHER] Pipeline cycle encountered an error:`, err?.message || err);
    throw err;
  }
}
