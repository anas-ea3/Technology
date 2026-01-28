import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  AIHero,
  AICapabilities,
  AIPersonas,
  AIConversations,
  AICompliance,
  AIAvailability,
  AIDemoSection,
} from "@/components/features/ai";

/**
 * SEO metadata for the RadixHR AI feature page.
 * Targets keywords related to AI HR assistant and UAE labor law compliance.
 */
export const metadata: Metadata = {
  title: "RadixHR AI | 24/7 HR Assistant | UAE Labor Law",
  description:
    "AI HR assistant available 24/7. Execute tasks, answer questions & ensure UAE labor law compliance instantly.",
  keywords: [
    "HR AI assistant",
    "AI HR chatbot",
    "UAE labor law AI",
    "HR automation",
    "intelligent HR assistant",
    "24/7 HR support",
    "AI payroll assistant",
    "HR chatbot UAE",
  ],
  alternates: {
    canonical: "/features/ai",
  },
  openGraph: {
    title: "RadixHR AI | 24/7 HR Assistant | UAE Labor Law",
    description:
      "AI HR assistant available 24/7. Execute tasks, answer questions & ensure UAE labor law compliance instantly.",
    type: "website",
    url: "https://radixhr.com/features/ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "RadixHR AI | 24/7 HR Assistant | UAE Labor Law",
    description:
      "AI HR assistant available 24/7. Execute tasks, answer questions & ensure UAE labor law compliance instantly.",
  },
};

/**
 * RadixHR AI feature page component.
 * Showcases the AI assistant with immersive dark design and interactive elements.
 */
export default function AIPage() {
  return (
    <main className="min-h-screen">
      <Navbar variant="dark" />
      <AIHero />
      <AICapabilities />
      <AIPersonas />
      <AIConversations />
      <AICompliance />
      <AIAvailability />
      <AIDemoSection />
      <Footer />
    </main>
  );
}
