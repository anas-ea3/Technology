/**
 * SoftwareApplication schema component for structured data.
 * Provides search engines with software product information.
 */

/**
 * Props for the SoftwareApplication schema component.
 * Allows customization of feature-specific details.
 */
interface SoftwareApplicationSchemaProps {
  /**
   * Name of the specific feature or module.
   * Used to customize the schema for different feature pages.
   */
  featureName?: string;

  /**
   * Description of the specific feature.
   * Provides context for the software application.
   */
  featureDescription?: string;
}

/**
 * SoftwareApplication structured data component.
 * Renders JSON-LD schema markup for software product pages.
 */
export function SoftwareApplicationSchema({
  featureName,
  featureDescription,
}: SoftwareApplicationSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: featureName ? `RadixHR - ${featureName}` : "RadixHR",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Human Resources Software",
    operatingSystem: "Web, iOS, Android",
    description:
      featureDescription ||
      "All-in-one HR software for UAE. WPS-compliant payroll, attendance, leave management & compliance automation.",
    url: "https://radixhr.com",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "AED",
      priceValidUntil: new Date(
        new Date().setFullYear(new Date().getFullYear() + 1)
      )
        .toISOString()
        .split("T")[0],
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "150",
      bestRating: "5",
      worstRating: "1",
    },
    featureList: [
      "WPS-Compliant Payroll",
      "Attendance Tracking",
      "Leave Management",
      "Employee Management",
      "Compliance Automation",
      "AI-Powered Insights",
      "Custom Reports",
    ],
    screenshot: "https://radixhr.com/images/dashboard-preview.png",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
