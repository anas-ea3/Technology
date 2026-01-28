import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  AuthorCard,
  BlogContent,
  ShareButtons,
  RelatedPosts,
  NewsletterSection,
} from "@/components/blog";
import { getPostBySlug, getAllPosts, getRelatedPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static paths for all blog posts.
 */
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

/**
 * Generate metadata for blog post pages.
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | RadixHR Blog",
    };
  }

  return {
    title: `${post.title} | RadixHR Blog`,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

/**
 * Blog post detail page.
 */
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);
  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://radixhr.com/blog/${slug}`;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <article className="pt-24 pb-8 md:pt-28 md:pb-12">
        {/* Header */}
        <header className="mx-auto max-w-3xl px-4">
          {/* Back link */}
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-[#703a95]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          {/* Category Badge */}
          <div className="mb-4">
            <span className="inline-block rounded-full bg-[#703a95]/10 px-3 py-1 text-sm font-medium text-[#703a95]">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="mb-6 text-lg text-zinc-600">{post.excerpt}</p>

          {/* Meta row */}
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readingTime} min read
            </span>
          </div>

          {/* Author */}
          <div className="mb-8 flex items-center justify-between">
            <AuthorCard author={post.author} />
            <ShareButtons url={shareUrl} title={post.title} />
          </div>
        </header>

        {/* Cover Image */}
        <div className="mx-auto mb-12 max-w-5xl px-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-100">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-3xl px-4">
          <BlogContent content={post.content} />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-12 border-t border-zinc-100 pt-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-zinc-500">Tags:</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Posts */}
        <div className="mx-auto max-w-5xl px-4">
          <RelatedPosts posts={relatedPosts} />
        </div>
      </article>

      {/* Newsletter */}
      <NewsletterSection />

      <Footer />
    </main>
  );
}
