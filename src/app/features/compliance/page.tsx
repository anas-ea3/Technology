import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  ComplianceHero,
  ComplianceFeatures,
  ComplianceFAQ,
} from "@/components/features/compliance";
import { FeatureDemoSection } from "@/components/demo";

/**
 * SEO metadata for the Compliance Management feature page.
 * Targets keywords related to UAE labor law compliance and HR regulatory management.
 */
export const metadata: Metadata = {
  title: "UAE Labor Law Compliance Software | WPS",
  description:
    "Stay compliant with UAE labor laws. WPS compliance, visa tracking, document management & audit trails.",
  keywords: [
    "UAE labor law compliance",
    "WPS compliance software",
    "HR compliance UAE",
    "visa tracking system",
    "document expiry tracking",
    "UAE HR software",
    "labor law audit",
    "MOHRE compliance",
  ],
  alternates: {
    canonical: "/features/compliance",
  },
  openGraph: {
    title: "UAE Labor Law Compliance Software | WPS",
    description:
      "Stay compliant with UAE labor laws. WPS compliance, visa tracking, document management & audit trails.",
    type: "website",
    url: "https://radixhr.com/features/compliance",
  },
  twitter: {
    card: "summary_large_image",
    title: "UAE Labor Law Compliance Software | WPS",
    description:
      "Stay compliant with UAE labor laws. WPS compliance, visa tracking, document management & audit trails.",
  },
};

/**
 * Benefits list for the compliance demo section.
 * Highlights key features users will see in the demo.
 */
const complianceDemoBenefits = [
  {
    title: "UAE Labor Law Setup",
    description:
      "See how RadixHR automatically applies UAE-specific rules and regulations.",
  },
  {
    title: "Document Tracking",
    description:
      "Learn how to track visa, Emirates ID, and document expirations automatically.",
  },
  {
    title: "WPS & Reporting",
    description:
      "Explore WPS file generation and compliance reporting for audits.",
  },
];

/**
 * Compliance Management feature page component.
 * Showcases compliance management capabilities with features, FAQ, and demo form.
 */
export default function CompliancePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <ComplianceHero />
      <ComplianceFeatures />
      <ComplianceFAQ />
      <FeatureDemoSection
        title="See Compliance Management in Action"
        subtitle="Book a personalized demo and discover how RadixHR keeps your organization compliant with UAE labor laws."
        benefits={complianceDemoBenefits}
      />
      <Footer />
    </main>
  );
}
