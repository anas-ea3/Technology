"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Hero from "@/components/industry/technology/Hero";
import Features from "@/components/industry/technology/Features";
import FAQ from "@/components/industry/technology/FAQ";
import Comparison from "@/components/industry/technology/Comparison";
import { FeatureDemoSection } from "@/components/demo";

const technologyDemoBenefits = [
  {
    title: "Remote Onboarding",
    description:
      "See how easy it is to onboard developers remotely with digital contracts and asset tracking.",
  },
  {
    title: "Global Payroll",
    description:
      "Watch how we handle multi-currency salary processing for distributed teams.",
  },
  {
    title: "IP Protection",
    description:
      "Learn how automated NDA and IP assignment workflows protect your company.",
  },
  {
    title: "Self-Service",
    description: "Explore the employee portal customized for tech-savvy users.",
  },
];

export default function TechnologyPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Comparison />
      <FAQ />
      <FeatureDemoSection
        title="See RadixHR in Action"
        subtitle="Book a personalized demo to see how we help tech companies scale."
        benefits={technologyDemoBenefits}
      />
      <Footer />
    </main>
  );
}
