"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Hero from "@/components/industry/data-analytics/Hero";
import Features from "@/components/industry/data-analytics/Features";
import FAQ from "@/components/industry/data-analytics/FAQ";
import Comparison from "@/components/industry/data-analytics/Comparison";
import { FeatureDemoSection } from "@/components/demo";

const dataDemoBenefits = [
  {
    title: "Instant Access",
    description:
      "Grant secure access to your data warehouse and BI tools immediately upon hiring.",
  },
  {
    title: "Global Compliance",
    description:
      "Ensure all data handlers are compliant with GDPR, CCPA, and local regulations.",
  },
  {
    title: "IP Protection",
    description:
      "Automated IP assignment and NDAs for every contractor and employee.",
  },
  {
    title: "Verified Skills",
    description: "Access candidates with pre-vetted SQL, Python, and R skills.",
  },
];

export default function DataAnalyticsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Comparison />
      <FAQ />
      <FeatureDemoSection
        title="Ready to build your dream data team?"
        subtitle="Book a demo to see how RadixHR simplifies global hiring for data leaders."
        benefits={dataDemoBenefits}
      />
      <Footer />
    </main>
  );
}
