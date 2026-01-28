"use client";

import { useState, useMemo } from "react";

import {
  BlogHero,
  BlogGrid,
  CategoryFilter,
  FeaturedPost,
  NewsletterSection,
} from "@/components/blog";
import type { BlogCategory, BlogPost } from "@/types/blog.types";

interface BlogPageContentProps {
  /** All blog posts */
  posts: BlogPost[];
  /** Available categories */
  categories: BlogCategory[];
  /** Featured post (if any) */
  featuredPost: BlogPost | null;
}

/**
 * Client-side blog page content with filtering capabilities.
 */
export function BlogPageContent({
  posts,
  categories,
  featuredPost,
}: BlogPageContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | null>(
    null
  );

  // Filter posts based on selected category
  const filteredPosts = useMemo(() => {
    if (!selectedCategory) {
      // Exclude featured post from grid when showing all
      return posts.filter(
        (post) => !featuredPost || post.slug !== featuredPost.slug
      );
    }
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory, featuredPost]);

  return (
    <>
      {/* Hero */}
      <BlogHero />

      <div className="mx-auto max-w-5xl px-6 pb-12">
        {/* Featured Post (only show when no category filter) */}
        {!selectedCategory && featuredPost && (
          <div className="mb-12">
            <FeaturedPost post={featuredPost} />
          </div>
        )}

        {/* Category Filter */}
        {categories.length > 0 && (
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        )}

        {/* Blog Grid */}
        <BlogGrid posts={filteredPosts} />
      </div>

      {/* Newsletter */}
      <NewsletterSection />
    </>
  );
}
