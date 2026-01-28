/**
 * BreadcrumbList schema component for structured data.
 * Helps search engines understand site hierarchy and navigation.
 */

/**
 * Breadcrumb item structure for schema generation.
 * Represents a single step in the breadcrumb trail.
 */
interface BreadcrumbItem {
  /**
   * Display name for the breadcrumb item.
   * Should be a short, descriptive label.
   */
  name: string;

  /**
   * URL path for the breadcrumb item.
   * Should be a relative or absolute URL.
   */
  url: string;
}

/**
 * Props for the Breadcrumb schema component.
 * Accepts an array of breadcrumb items to render.
 */
interface BreadcrumbSchemaProps {
  /**
   * Array of breadcrumb items in order from root to current page.
   * First item should typically be the homepage.
   */
  items: BreadcrumbItem[];
}

/**
 * Base URL for constructing absolute URLs.
 * Used to ensure all breadcrumb URLs are fully qualified.
 */
const baseUrl = "https://radixhr.com";

/**
 * BreadcrumbList structured data component.
 * Renders JSON-LD schema markup for breadcrumb navigation.
 */
export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
