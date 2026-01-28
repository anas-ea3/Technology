import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogPageContent } from "@/components/blog";
import { getAllPosts, getCategories, getFeaturedPost } from "@/lib/blog";

/**
 * Blog list page metadata.
 * Optimized for search visibility and content discovery.
 */
export const metadata: Metadata = {
  title: "HR Blog | Payroll, Compliance & Workplace Insights",
  description:
    "HR insights, payroll compliance tips & workplace trends. Stay informed with RadixHR's latest HR knowledge.",
  keywords: [
    "HR blog",
    "payroll compliance",
    "UAE labor law",
    "HR best practices",
    "workplace trends",
    "employee management tips",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "HR Blog | Payroll, Compliance & Workplace Insights",
    description:
      "HR insights, payroll compliance tips & workplace trends. Stay informed with RadixHR's latest HR knowledge.",
    type: "website",
    url: "https://radixhr.com/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "HR Blog | Payroll, Compliance & Workplace Insights",
    description:
      "HR insights, payroll compliance tips & workplace trends. Stay informed with RadixHR's latest HR knowledge.",
  },
};

/**
 * Blog list page displaying all posts with filtering by category.
 * Server component that fetches data and passes to client component for interactivity.
 */
export default function BlogPage() {
  // Fetch data on server
  const posts = getAllPosts();
  const categories = getCategories();
  const featuredPost = getFeaturedPost();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <BlogPageContent
        posts={posts}
        categories={categories}
        featuredPost={featuredPost}
      />
      <Footer />
    </main>
  );
}
