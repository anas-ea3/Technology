import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  EmployeesHero,
  EmployeesFeatures,
  EmployeesFAQ,
} from "@/components/features/employees";
import { FeatureDemoSection } from "@/components/demo";

/**
 * SEO metadata for the Employee Management feature page.
 * Targets keywords related to employee management and HR software.
 */
export const metadata: Metadata = {
  title: "Employee Management Software UAE | HR Profiles",
  description:
    "Centralized employee profiles, automated onboarding, document management & org charts for UAE businesses.",
  keywords: [
    "employee management software",
    "HR employee profiles",
    "onboarding software UAE",
    "employee directory",
    "org chart software",
    "employee document management",
    "offboarding software",
    "UAE HR software",
  ],
  alternates: {
    canonical: "/features/employees",
  },
  openGraph: {
    title: "Employee Management Software UAE | HR Profiles",
    description:
      "Centralized employee profiles, automated onboarding, document management & org charts for UAE businesses.",
    type: "website",
    url: "https://radixhr.com/features/employees",
  },
  twitter: {
    card: "summary_large_image",
    title: "Employee Management Software UAE | HR Profiles",
    description:
      "Centralized employee profiles, automated onboarding, document management & org charts for UAE businesses.",
  },
};

/**
 * Benefits list for the employees demo section.
 * Highlights key features users will see in the demo.
 */
const employeesDemoBenefits = [
  {
    title: "Centralized Employee Data",
    description:
      "See how all employee information is organized in one accessible place.",
  },
  {
    title: "Automated Workflows",
    description:
      "Learn how onboarding and offboarding tasks are automated and tracked.",
  },
  {
    title: "Document Management",
    description:
      "Discover secure document storage with e-signatures and retention policies.",
  },
  {
    title: "Custom Configuration",
    description:
      "Explore how custom fields and workflows can match your organization's needs.",
  },
];

/**
 * Employee Management feature page component.
 * Showcases employee management capabilities with features, FAQ, and demo form.
 */
export default function EmployeesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <EmployeesHero />
      <EmployeesFeatures />
      <EmployeesFAQ />
      <FeatureDemoSection
        title="See Employee Management in Action"
        subtitle="Book a personalized demo and discover how RadixHR can transform your employee management."
        benefits={employeesDemoBenefits}
      />
      <Footer />
    </main>
  );
}
