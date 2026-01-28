import type { Metadata } from "next";
import { Footer, Navbar } from "@/components/layout";
import { ContactSection } from "@/components/contact";
import { LocalBusinessSchema } from "@/components/seo";

/**
 * SEO metadata for the Contact Us page.
 * Optimized for search visibility with targeted keywords and social sharing.
 */
export const metadata: Metadata = {
  title: "Contact RadixHR | HR Software Support Dubai & India",
  description:
    "Get in touch with RadixHR. Contact our Dubai HQ or India center for HR software demos, support & inquiries.",
  keywords: [
    "contact RadixHR",
    "HR software support",
    "RadixHR Dubai",
    "RadixHR India",
    "HR software inquiries",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact RadixHR | HR Software Support Dubai & India",
    description:
      "Get in touch with RadixHR. Contact our Dubai HQ or India center for HR software demos, support & inquiries.",
    type: "website",
    url: "https://radixhr.com/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact RadixHR | HR Software Support Dubai & India",
    description:
      "Get in touch with RadixHR. Contact our Dubai HQ or India center for HR software demos, support & inquiries.",
  },
};

/**
 * Contact Us page component.
 * Displays office locations, contact information, and a contact form.
 */
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Structured Data for Local Business */}
      <LocalBusinessSchema location="dubai" />
      <LocalBusinessSchema location="india" />

      {/* Navigation */}
      <Navbar />

      {/* Contact Section */}
      <main className="pt-20">
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
