import type { Metadata } from "next";
import MotionBlogPortal from "@/components/blog/MotionBlogPortal";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata: Metadata = {
  title: "The Smart Blog | AI, Technology, Trading & Future Systems",
  description:
    "Explore in-depth technology journalism, artificial intelligence breakthroughs, trading analysis, and emerging digital innovations.",
  alternates: {
    canonical: `https://blog.thesmartmag.com`,
  },
  robots: { index: true, follow: true },
};

export default function BlogIndexPage() {
  return <MotionBlogPortal />;
}
