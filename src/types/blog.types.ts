/**
 * Blog category options for organizing and filtering posts.
 */
export type BlogCategory =
  | "HR Best Practices"
  | "Payroll & Compliance"
  | "Employee Experience"
  | "Product Updates"
  | "Industry Insights"
  | "Company Culture";

/**
 * Author information for blog posts.
 */
export interface BlogAuthor {
  /** Author's display name */
  name: string;
  /** Author's role/title */
  role: string;
  /** Optional path to author's avatar image */
  avatar?: string;
}

/**
 * Frontmatter metadata for blog posts parsed from MDX files.
 */
export interface BlogFrontmatter {
  /** URL-friendly slug for the post */
  slug: string;
  /** Post title */
  title: string;
  /** Short description for cards and SEO */
  excerpt: string;
  /** Publication date in ISO format (YYYY-MM-DD) */
  date: string;
  /** Author information */
  author: BlogAuthor;
  /** Path to cover image */
  coverImage: string;
  /** Alt text for cover image */
  coverImageAlt: string;
  /** Post category */
  category: BlogCategory;
  /** Tags for filtering and SEO */
  tags: string[];
  /** Auto-calculated reading time in minutes */
  readingTime?: number;
  /** Whether this is a featured post */
  featured?: boolean;
  /** Whether this post is a draft (not shown in production) */
  draft?: boolean;
}

/**
 * Complete blog post data including content.
 */
export interface BlogPost extends BlogFrontmatter {
  /** Raw MDX content */
  content: string;
}
