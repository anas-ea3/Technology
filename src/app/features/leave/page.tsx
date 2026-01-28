import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  LeaveHero,
  LeaveFeatures,
  LeaveFAQ,
} from "@/components/features/leave";
import { FeatureDemoSection } from "@/components/demo";

/**
 * SEO metadata for the Leave Management feature page.
 * Targets keywords related to leave management and time-off tracking software.
 */
export const metadata: Metadata = {
  title: "Leave Management Software UAE | Approvals",
  description:
    "Customizable leave types, automatic accruals & approval workflows. WhatsApp notifications for UAE teams.",
  keywords: [
    "leave management software",
    "leave tracking UAE",
    "employee leave system",
    "leave approval workflow",
    "annual leave management",
    "sick leave tracking",
    "HR leave software",
    "UAE HR software",
  ],
  alternates: {
    canonical: "/features/leave",
  },
  openGraph: {
    title: "Leave Management Software UAE | Approvals",
    description:
      "Customizable leave types, automatic accruals & approval workflows. WhatsApp notifications for UAE teams.",
    type: "website",
    url: "https://radixhr.com/features/leave",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leave Management Software UAE | Approvals",
    description:
      "Customizable leave types, automatic accruals & approval workflows. WhatsApp notifications for UAE teams.",
  },
};

/**
 * Benefits list for the leave demo section.
 * Highlights key features users will see in the demo.
 */
const leaveDemoBenefits = [
  {
    title: "Employee Self-Service",
    description:
      "See how employees request and track leave through the portal.",
  },
  {
    title: "Policy Configuration",
    description: "Learn how to set up custom leave rules and accruals.",
  },
  {
    title: "Approval Workflows",
    description:
      "Explore the streamlined approval process with clash detection.",
  },
  {
    title: "Integrations",
    description: "Discover notification and calendar sync options.",
  },
];

/**
 * Leave Management feature page component.
 * Showcases leave management capabilities with features, FAQ, and demo form.
 */
export default function LeavePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <LeaveHero />
      <LeaveFeatures />
      <LeaveFAQ />
      <FeatureDemoSection
        title="See Leave Management in Action"
        subtitle="Book a personalized demo and discover how RadixHR can transform your leave management process."
        benefits={leaveDemoBenefits}
      />
      <Footer />
    </main>
  );
}
