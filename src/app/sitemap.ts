import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";
const baseUrl = "https://radixhr.com";

/**
 * Recursively discovers all static routes from src/app
 * Finds page.tsx files and converts to route paths
 * Excludes dynamic routes [ ] and API routes
 */
function discoverStaticRoutes(): string[] {
  const appDir = path.join(process.cwd(), "src/app");
  const routes: string[] = [];

  function walkDirectory(dir: string, currentRoute: string = "") {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        // Skip dynamic routes and API routes
        if (
          entry.name.includes("[") ||
          entry.name.includes("]") ||
          entry.name === "api"
        ) {
          continue;
        }
        // Use forward slash for URL paths (works on all platforms)
        walkDirectory(fullPath, `${currentRoute}/${entry.name}`);
      } else if (entry.name === "page.tsx") {
        routes.push(currentRoute);
      }
    }
  }

  walkDirectory(appDir);
  return routes;
}

/**
 * Determines SEO metadata for a route
 */
function getRouteMetadata(route: string) {
  if (route === "") return { priority: 1, changeFrequency: "monthly" as const };
  if (route === "/blog")
    return { priority: 0.8, changeFrequency: "weekly" as const };
  if (route.startsWith("/features/"))
    return { priority: 0.9, changeFrequency: "monthly" as const };
  if (route === "/gratuity-calculator")
    return { priority: 0.8, changeFrequency: "monthly" as const };
  return { priority: 0.8, changeFrequency: "monthly" as const };
}

/**
 * Generates complete sitemap with static routes + blog posts
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Discover all static routes
  const staticRoutes = discoverStaticRoutes();

  // Generate static route entries
  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    ...getRouteMetadata(route),
  }));

  // Fetch all published blog posts (excludes drafts in production)
  const posts = getAllPosts();

  // Generate blog post entries
  const blogEntries = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
