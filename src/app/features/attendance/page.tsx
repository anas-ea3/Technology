import type { Metadata } from "next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  AttendanceHero,
  AttendanceFeatures,
  AttendanceFAQ,
} from "@/components/features/attendance";
import { FeatureDemoSection } from "@/components/demo";

/**
 * SEO metadata for the Attendance & Time Tracking feature page.
 * Targets keywords related to attendance management and time tracking software.
 */
export const metadata: Metadata = {
  title: "Attendance & Time Tracking Software UAE",
  description:
    "Track attendance with geofence, biometric & mobile clock-in. Automatic payroll sync for UAE businesses.",
  keywords: [
    "attendance tracking software",
    "time tracking UAE",
    "employee clock in system",
    "geofence attendance",
    "biometric attendance system",
    "HR attendance management",
    "payroll integration",
    "UAE HR software",
  ],
  alternates: {
    canonical: "/features/attendance",
  },
  openGraph: {
    title: "Attendance & Time Tracking Software UAE",
    description:
      "Track attendance with geofence, biometric & mobile clock-in. Automatic payroll sync for UAE businesses.",
    type: "website",
    url: "https://radixhr.com/features/attendance",
  },
  twitter: {
    card: "summary_large_image",
    title: "Attendance & Time Tracking Software UAE",
    description:
      "Track attendance with geofence, biometric & mobile clock-in. Automatic payroll sync for UAE businesses.",
  },
};

/**
 * Benefits list for the attendance demo section.
 * Highlights key features users will see in the demo.
 */
const attendanceDemoBenefits = [
  {
    title: "Multiple Clock-in Options",
    description: "See mobile, web, and biometric clock-in methods in action.",
  },
  {
    title: "Geofence Verification",
    description: "Learn how location-based attendance verification works.",
  },
  {
    title: "HR Dashboard",
    description:
      "Explore the centralized attendance management view with attempt tracking.",
  },
  {
    title: "Payroll Integration",
    description: "Discover how attendance data automatically syncs to payroll.",
  },
];

/**
 * Attendance & Time Tracking feature page component.
 * Showcases attendance management capabilities with features, FAQ, and demo form.
 */
export default function AttendancePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AttendanceHero />
      <AttendanceFeatures />
      <AttendanceFAQ />
      <FeatureDemoSection
        title="See Attendance Tracking in Action"
        subtitle="Book a personalized demo and discover how RadixHR can transform your attendance management."
        benefits={attendanceDemoBenefits}
      />
      <Footer />
    </main>
  );
}
