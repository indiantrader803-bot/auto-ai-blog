import type { Metadata } from "next";
import FullBlogMagazineView from "@/components/blog/FullBlogMagazineView";

export const dynamic = "force-dynamic";
export const revalidate = 60;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://thesmartmag.com";

export const metadata: Metadata = {
  title: "Blog: AI, Tech, Trading & Travel Deep-Dives | TheSmartMag",
  description:
    "Browse all TheSmartMag articles: artificial intelligence breakthroughs, algorithmic trading & prop firm analysis, software engineering, and luxury travel guides.",
  alternates: {
    canonical: `https://blog.thesmartmag.com`,
  },
  robots: { index: true, follow: true },
};

export default function BlogIndexPage() {
  return <FullBlogMagazineView />;
}
