/**
 * XML Sitemap configuration for RadixHR website.
 * Generates sitemap.xml for search engine crawlers to discover all pages.
 */

import type { MetadataRoute } from "next";

/**
 * Force static generation for static export compatibility.
 * Required when using output: "export" in next.config.
 */
export const dynamic = "force-static";

/**
 * Base URL for the RadixHR website.
 * Used to construct absolute URLs in the sitemap.
 */
const baseUrl = "https://radixhr.com";

/**
 * Generates the sitemap for the RadixHR website.
 * Returns an array of URL entries with metadata for search engines.
 *
 * @returns {MetadataRoute.Sitemap} Array of sitemap entries
 */
export default function sitemap(): MetadataRoute.Sitemap {
  /**
   * Static routes for the website.
   * Includes all main pages and feature pages.
   */
  const routes = [
    "",
    "/about",
    "/contact",
    "/book-demo",
    "/terms",
    "/blog",
    "/features/employees",
    "/features/attendance",
    "/features/leave",
    "/features/payroll",
    "/features/ai",
    "/features/reports",
    "/features/compliance",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2025-01-22"),
    changeFrequency: route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/features") ? 0.9 : 0.8,
  }));
}
