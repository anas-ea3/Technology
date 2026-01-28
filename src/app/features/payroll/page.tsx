import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  PayrollHero,
  PayrollFeatures,
  PayrollFAQ,
} from "@/components/features/payroll";
import { FeatureDemoSection } from "@/components/demo";

/**
 * SEO metadata for the Payroll Management feature page.
 * Targets keywords related to payroll software and WPS compliance in UAE.
 */
export const metadata: Metadata = {
  title: "Payroll Software UAE | WPS Compliant",
  description:
    "Process UAE payroll with confidence. Multi-company support, flexible components & WPS compliance built-in.",
  keywords: [
    "payroll software UAE",
    "WPS compliant payroll",
    "salary processing software",
    "UAE payroll system",
    "multi-company payroll",
    "payroll approval workflow",
    "SIF file generation",
    "HR payroll software",
  ],
  alternates: {
    canonical: "/features/payroll",
  },
  openGraph: {
    title: "Payroll Software UAE | WPS Compliant",
    description:
      "Process UAE payroll with confidence. Multi-company support, flexible components & WPS compliance built-in.",
    type: "website",
    url: "https://radixhr.com/features/payroll",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payroll Software UAE | WPS Compliant",
    description:
      "Process UAE payroll with confidence. Multi-company support, flexible components & WPS compliance built-in.",
  },
};

/**
 * Benefits list for the payroll demo section.
 * Highlights key features users will see in the demo.
 */
const payrollDemoBenefits = [
  {
    title: "Salary Configuration",
    description:
      "Learn how to set up salary components and structures for your organization.",
  },
  {
    title: "Multi-Entity Payroll",
    description:
      "See how to manage payroll across companies, locations, and currencies.",
  },
  {
    title: "Approval Workflows",
    description:
      "Explore configurable approval chains and audit trail features.",
  },
  {
    title: "WPS Compliance",
    description:
      "Discover automated SIF file generation and validation checks.",
  },
];

/**
 * Payroll Management feature page component.
 * Showcases payroll management capabilities with features, FAQ, and demo form.
 */
export default function PayrollPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PayrollHero />
      <PayrollFeatures />
      <PayrollFAQ />
      <FeatureDemoSection
        title="See Payroll Management in Action"
        subtitle="Book a personalized demo and discover how RadixHR can transform your payroll process."
        benefits={payrollDemoBenefits}
      />
      <Footer />
    </main>
  );
}
