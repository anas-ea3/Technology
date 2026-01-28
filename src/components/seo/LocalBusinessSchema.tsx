/**
 * LocalBusiness schema component for structured data.
 * Optimizes RadixHR office locations for local search results.
 */

/**
 * Props for the LocalBusiness schema component.
 * Allows customization of location details.
 */
interface LocalBusinessSchemaProps {
  /**
   * Location identifier to render.
   * Defaults to "dubai" for the main headquarters.
   */
  location?: "dubai" | "india";
}

/**
 * LocalBusiness structured data for RadixHR office locations.
 * Renders JSON-LD schema markup for local business search optimization.
 */
export function LocalBusinessSchema({
  location = "dubai",
}: LocalBusinessSchemaProps) {
  /**
   * Dubai headquarters location data.
   * Main office for UAE operations.
   */
  const dubaiSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://radixhr.com/#dubai-office",
    name: "RadixHR - Dubai Headquarters",
    image: "https://radixhr.com/images/radix-logo.svg",
    url: "https://radixhr.com",
    telephone: "+971-52-86-21714",
    email: "info@radixhr.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Business Bay",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.1867,
      longitude: 55.2584,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    priceRange: "$$",
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
  };

  /**
   * India development center location data.
   * Tech and development operations.
   */
  const indiaSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://radixhr.com/#india-office",
    name: "RadixHR - India Development Center",
    image: "https://radixhr.com/images/radix-logo.svg",
    url: "https://radixhr.com",
    telephone: "+91-7619-205-245",
    email: "info@radixhr.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tech Park",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  const schema = location === "dubai" ? dubaiSchema : indiaSchema;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
