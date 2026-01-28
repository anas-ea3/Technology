import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  AboutClients,
  AboutContact,
  AboutHero,
  AboutStory,
  AboutValues,
} from "@/components/about";

/**
 * SEO metadata for the About Us page.
 * Optimized for search visibility with targeted keywords and social sharing.
 */
export const metadata: Metadata = {
  title: "About RadixHR | HR Software Company Dubai & India",
  description:
    "Learn about RadixHR - transforming HR and payroll for UAE businesses. Dubai HQ, India development center.",
  keywords: [
    "about RadixHR",
    "HR software company",
    "Dubai HR solutions",
    "RadixHR mission",
    "HR technology",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About RadixHR | HR Software Company Dubai & India",
    description:
      "Learn about RadixHR - transforming HR and payroll for UAE businesses. Dubai HQ, India development center.",
    type: "website",
    url: "https://radixhr.com/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About RadixHR | HR Software Company Dubai & India",
    description:
      "Learn about RadixHR - transforming HR and payroll for UAE businesses. Dubai HQ, India development center.",
  },
};

/**
 * About Us page component.
 * Displays company story and core values.
 */
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutClients />
      <AboutContact />
      <Footer />
    </main>
  );
}
