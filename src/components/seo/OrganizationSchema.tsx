/**
 * Organization schema component for structured data.
 * Provides search engines with information about the RadixHR brand entity.
 */

/**
 * Organization structured data for the RadixHR brand.
 * Renders JSON-LD schema markup for brand recognition in search results.
 */
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RadixHR",
    url: "https://radixhr.com",
    logo: "https://radixhr.com/images/radix-logo.svg",
    description:
      "All-in-one HR software for UAE. WPS-compliant payroll, attendance, leave management & compliance automation.",
    foundingDate: "2024",
    sameAs: [
      "https://www.linkedin.com/company/radix-hr",
      "https://twitter.com/radix_hr",
      "https://www.instagram.com/radix_hr/",
      "https://www.facebook.com/radixhrapp",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+971-52-86-21714",
      email: "info@radixhr.com",
      contactType: "customer service",
      areaServed: "AE",
      availableLanguage: ["English", "Arabic"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
