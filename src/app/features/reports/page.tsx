import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  ReportsHero,
  ReportsFeatures,
  ReportsFAQ,
} from "@/components/features/reports";
import { FeatureDemoSection } from "@/components/demo";

/**
 * SEO metadata for the Reports & Analytics feature page.
 * Targets keywords related to HR reporting and analytics software.
 */
export const metadata: Metadata = {
  title: "HR Reports & Analytics | AI Insights",
  description:
    "Generate HR reports instantly. Built-in analytics, AI-powered custom reports & visual dashboards for HR.",
  keywords: [
    "HR reports",
    "HR analytics",
    "workforce analytics",
    "AI report builder",
    "HR dashboards",
    "employee reports",
    "payroll reports",
    "attendance reports",
    "UAE HR software",
  ],
  alternates: {
    canonical: "/features/reports",
  },
  openGraph: {
    title: "HR Reports & Analytics | AI Insights",
    description:
      "Generate HR reports instantly. Built-in analytics, AI-powered custom reports & visual dashboards for HR.",
    type: "website",
    url: "https://radixhr.com/features/reports",
  },
  twitter: {
    card: "summary_large_image",
    title: "HR Reports & Analytics | AI Insights",
    description:
      "Generate HR reports instantly. Built-in analytics, AI-powered custom reports & visual dashboards for HR.",
  },
};

/**
 * Benefits list for the reports demo section.
 * Highlights key features users will see in the demo.
 */
const reportsDemoBenefits = [
  {
    title: "Built-in Report Library",
    description:
      "Explore 25+ pre-configured reports covering all aspects of HR management.",
  },
  {
    title: "AI Report Builder",
    description:
      "See how to create custom reports using natural language—no technical skills needed.",
  },
  {
    title: "Export & Scheduling",
    description:
      "Learn about multi-format exports and automated report delivery options.",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Discover interactive dashboards for real-time workforce insights.",
  },
];

/**
 * Reports & Analytics feature page component.
 * Showcases reporting and analytics capabilities with features, FAQ, and demo form.
 */
export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <ReportsHero />
      <ReportsFeatures />
      <ReportsFAQ />
      <FeatureDemoSection
        title="See Reports & Analytics in Action"
        subtitle="Book a personalized demo and discover how RadixHR can transform your HR reporting."
        benefits={reportsDemoBenefits}
      />
      <Footer />
    </main>
  );
}
