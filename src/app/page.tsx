import type { Metadata } from "next";
import {
  AutomationSection,
  CTASection,
  FAQ,
  FeaturesBento,
  Hero,
  HeroBanner,
  Industries,
  LogoCloud,
  ResultsSection,
} from "@/components/home";
import { Footer, Navbar } from "@/components/layout";

/**
 * SEO metadata for the RadixHR homepage.
 * Optimized titles and descriptions for search engine visibility.
 */
export const metadata: Metadata = {
  title: "RadixHR | HR Software UAE | Payroll & Attendance",
  description:
    "Automate HR, payroll & compliance in one platform. WPS-compliant, smart attendance & AI insights for UAE businesses.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "RadixHR | HR Software UAE | Payroll & Attendance",
    description:
      "Automate HR, payroll & compliance in one platform. WPS-compliant, smart attendance & AI insights for UAE businesses.",
    type: "website",
    url: "https://radixhr.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "RadixHR | HR Software UAE | Payroll & Attendance",
    description:
      "Automate HR, payroll & compliance in one platform. WPS-compliant, smart attendance & AI insights for UAE businesses.",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Hero Banner - App Preview */}
      <HeroBanner />

      {/* Logo Cloud - Social Proof */}
      <LogoCloud />

      {/* Automation Section */}
      <AutomationSection />

      {/* Features Bento Grid */}
      <FeaturesBento />

      {/* Results & Compliance */}
      <ResultsSection />

      {/* Industries We Serve */}
      <Industries />

      {/* FAQ */}
      <FAQ />

      {/* Final CTA with Demo Form */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
