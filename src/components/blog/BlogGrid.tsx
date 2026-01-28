"use client";

import { BlogCard } from "./BlogCard";
import type { BlogPost } from "@/types/blog.types";

interface BlogGridProps {
  /** Array of blog posts to display */
  posts: BlogPost[];
}

/**
 * Responsive grid layout for blog post cards.
 * Displays 1 column on mobile, 2 on tablet, 3 on desktop.
 */
export function BlogGrid({ posts }: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-zinc-500">No posts found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <BlogCard key={post.slug} post={post} index={index} />
      ))}
    </div>
  );
}
