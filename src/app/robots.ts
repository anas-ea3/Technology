/**
 * Robots.txt configuration for RadixHR website.
 * Controls search engine crawler access and behavior.
 */

import type { MetadataRoute } from "next";

/**
 * Force static generation for static export compatibility.
 * Required when using output: "export" in next.config.
 */
export const dynamic = "force-static";

/**
 * Generates the robots.txt configuration.
 * Allows all crawlers to access all pages and references the sitemap.
 *
 * @returns {MetadataRoute.Robots} Robots.txt configuration object
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://radixhr.com/sitemap.xml",
  };
}
