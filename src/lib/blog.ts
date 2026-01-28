import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

import type { BlogPost, BlogFrontmatter, BlogCategory } from "@/types/blog.types";

/** Path to blog content directory */
const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

/**
 * Get all blog posts sorted by date (newest first).
 * Filters out draft posts in production.
 * @returns Array of blog posts with frontmatter and content
 */
export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  const posts = files
    .map((file) => {
      const filePath = path.join(BLOG_DIR, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);

      const readTime = readingTime(content);

      return {
        ...data,
        slug: file.replace(/\.mdx$/, ""),
        content,
        readingTime: Math.ceil(readTime.minutes),
      } as BlogPost;
    })
    .filter((post) => {
      // Filter out drafts in production
      if (process.env.NODE_ENV === "production" && post.draft) {
        return false;
      }
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

/**
 * Get a single blog post by slug.
 * @param slug - URL slug of the post
 * @returns Blog post or null if not found
 */
export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  const readTime = readingTime(content);

  return {
    ...data,
    slug,
    content,
    readingTime: Math.ceil(readTime.minutes),
  } as BlogPost;
}

/**
 * Get related posts based on category and tags.
 * @param currentPost - The current post to find related content for
 * @param limit - Maximum number of related posts to return
 * @returns Array of related blog posts
 */
export function getRelatedPosts(currentPost: BlogPost, limit: number = 3): BlogPost[] {
  const allPosts = getAllPosts();

  const scoredPosts = allPosts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      let score = 0;

      // Same category = 3 points
      if (post.category === currentPost.category) {
        score += 3;
      }

      // Shared tags = 1 point each
      const sharedTags = post.tags.filter((tag) => currentPost.tags.includes(tag));
      score += sharedTags.length;

      return { post, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return scoredPosts.slice(0, limit).map(({ post }) => post);
}

/**
 * Get all unique categories from published posts.
 * @returns Array of category strings
 */
export function getCategories(): BlogCategory[] {
  const posts = getAllPosts();
  const categories = new Set<BlogCategory>();

  posts.forEach((post) => {
    categories.add(post.category);
  });

  return Array.from(categories);
}

/**
 * Get the featured post (most recent with featured flag, or just most recent).
 * @returns The featured blog post or null if no posts exist
 */
export function getFeaturedPost(): BlogPost | null {
  const posts = getAllPosts();

  // First try to find a post with featured flag
  const featured = posts.find((post) => post.featured);
  if (featured) {
    return featured;
  }

  // Otherwise return the most recent post
  return posts[0] || null;
}


/**
 * Get posts filtered by category.
 * @param category - Category to filter by
 * @returns Array of posts in that category
 */
export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return getAllPosts().filter((post) => post.category === category);
}
