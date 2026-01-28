"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

import { formatDate } from "@/lib/format";
import type { BlogPost } from "@/types/blog.types";

interface BlogCardProps {
  /** Blog post data */
  post: BlogPost;
  /** Animation delay for stagger effect */
  index?: number;
}

/**
 * Blog post card for grid display with cover image, title, excerpt, and author.
 */
export function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/blog/${post.slug}`} className="block">
        {/* Cover Image */}
        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-zinc-100">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Category Badge */}
        <div className="mb-2">
          <span className="inline-block rounded-full bg-[#703a95]/10 px-3 py-1 text-xs font-medium text-[#703a95]">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-2 text-lg font-semibold text-zinc-900 transition-colors group-hover:text-[#703a95] md:text-xl">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="mb-4 line-clamp-2 text-sm text-zinc-600">{post.excerpt}</p>

        {/* Meta: Author & Reading Time */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {post.author.avatar ? (
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={28}
                height={28}
                className="rounded-full"
              />
            ) : (
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#532b6e] text-xs font-medium text-white">
                {post.author.name.charAt(0)}
              </div>
            )}
            <span className="text-sm text-zinc-600">{post.author.name}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-zinc-400">
            <Clock className="h-3.5 w-3.5" />
            <span>{post.readingTime} min read</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
