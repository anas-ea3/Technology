"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";

import { formatDate } from "@/lib/format";
import type { BlogPost } from "@/types/blog.types";

interface FeaturedPostProps {
  /** Featured blog post data */
  post: BlogPost;
}

/**
 * Large featured post card for hero display.
 */
export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-zinc-200/50 transition-shadow hover:shadow-xl">
          <div className="grid gap-0 md:grid-cols-2">
            {/* Cover Image */}
            <div className="relative aspect-[16/10] md:aspect-auto">
              <Image
                src={post.coverImage}
                alt={post.coverImageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
              {/* Featured Badge */}
              <div className="absolute left-4 top-4">
                <span className="rounded-full bg-[#703a95] px-3 py-1 text-xs font-medium text-white shadow-lg">
                  Featured
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-6 md:p-8">
              {/* Category */}
              <span className="mb-2 text-sm font-medium text-[#703a95]">
                {post.category}
              </span>

              {/* Title */}
              <h2 className="mb-3 text-2xl font-bold text-zinc-900 transition-colors group-hover:text-[#703a95] md:text-3xl">
                {post.title}
              </h2>

              {/* Excerpt */}
              <p className="mb-6 line-clamp-3 text-zinc-600">{post.excerpt}</p>

              {/* Meta */}
              <div className="mb-6 flex items-center gap-4 text-sm text-zinc-500">
                <span>{formatDate(post.date)}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readingTime} min read
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {post.author.avatar ? (
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#532b6e] text-sm font-medium text-white">
                      {post.author.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-zinc-900">{post.author.name}</p>
                    <p className="text-sm text-zinc-500">{post.author.role}</p>
                  </div>
                </div>

                {/* Read More */}
                <span className="flex items-center gap-1 font-medium text-[#703a95] transition-all group-hover:gap-2">
                  Read more
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
