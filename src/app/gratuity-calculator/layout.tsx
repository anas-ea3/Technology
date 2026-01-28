import type { Metadata } from "next";

/**
 * Metadata for the Gratuity Calculator page.
 * SEO-optimized with comprehensive keywords, Open Graph, and Twitter card data.
 * Optimized for Google indexing and featured snippets.
 */
export const metadata: Metadata = {
  title: "Gratuity Calculator UAE - Calculate End of Service Benefits | RadixHR",
  description:
    "Free UAE Gratuity Calculator. Calculate your gratuity as per UAE Labour Law instantly. Get accurate estimates based on basic salary and years of service. 21 days for 1-5 years, 30 days for 5+ years. Tax-free payment within 14 days.",
  keywords: [
    "gratuity calculator UAE",
    "UAE gratuity calculator",
    "gratuity calculation UAE",
    "end of service benefits calculator",
    "UAE labour law gratuity",
    "gratuity formula UAE",
    "gratuity calculation formula",
    "UAE gratuity rules 2024",
    "end of service gratuity calculator",
    "gratuity eligibility UAE",
    "gratuity calculation 21 days 30 days",
    "UAE gratuity calculator 2024",
    "calculate gratuity online UAE",
    "gratuity calculator for unlimited contract",
    "gratuity calculator for limited contract",
    "how to calculate gratuity in UAE",
    "UAE labour law gratuity calculation",
    "gratuity cap UAE",
    "gratuity payment timeline UAE",
  ],
  alternates: {
    canonical: "https://radixhr.com/gratuity-calculator",
  },
  openGraph: {
    title: "Gratuity Calculator UAE - Calculate End of Service Benefits | RadixHR",
    description:
      "Free UAE Gratuity Calculator. Calculate your gratuity as per UAE Labour Law instantly. Get accurate estimates based on basic salary and years of service. 21 days for 1-5 years, 30 days for 5+ years.",
    type: "website",
    url: "https://radixhr.com/gratuity-calculator",
    siteName: "RadixHR",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gratuity Calculator UAE - Calculate End of Service Benefits | RadixHR",
    description:
      "Free UAE Gratuity Calculator. Calculate your gratuity as per UAE Labour Law instantly. 21 days for 1-5 years, 30 days for 5+ years. Tax-free payment within 14 days.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * Layout for the Gratuity Calculator page.
 * Passes through children without additional UI.
 * This file is required to export metadata for the client component page.
 */
export default function GratuityCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
