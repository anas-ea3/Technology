"use client";

import { motion } from "framer-motion";

import { BlogCard } from "./BlogCard";
import type { BlogPost } from "@/types/blog.types";

interface RelatedPostsProps {
  /** Related blog posts to display */
  posts: BlogPost[];
}

/**
 * Related posts section for blog detail pages.
 */
export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-zinc-100 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900 md:text-3xl">
          Related Articles
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
