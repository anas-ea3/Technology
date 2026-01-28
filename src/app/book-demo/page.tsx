import type { Metadata } from "next";
import { Footer, Navbar } from "@/components/layout";
import { DemoHero, DemoBookingForm, DemoFAQ } from "@/components/demo";
import { AboutClients } from "@/components/about";

/**
 * SEO metadata for the Book Your Free Demo page.
 * Optimized for search visibility and conversion with compelling copy.
 */
export const metadata: Metadata = {
  title: "Book Your Free HR Software Demo | RadixHR UAE",
  description:
    "Schedule a personalized RadixHR demo. See WPS-compliant payroll, attendance & leave management in action.",
  keywords: [
    "book demo RadixHR",
    "HR software demo",
    "payroll demo",
    "HR platform demo",
    "RadixHR demo request",
  ],
  alternates: {
    canonical: "/book-demo",
  },
  openGraph: {
    title: "Book Your Free HR Software Demo | RadixHR UAE",
    description:
      "Schedule a personalized RadixHR demo. See WPS-compliant payroll, attendance & leave management in action.",
    type: "website",
    url: "https://radixhr.com/book-demo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Your Free HR Software Demo | RadixHR UAE",
    description:
      "Schedule a personalized RadixHR demo. See WPS-compliant payroll, attendance & leave management in action.",
  },
};

/**
 * Book Your Free Demo page component.
 * Displays a hero section and demo booking form for lead capture.
 */
export default function BookDemoPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        {/* Hero Section */}
        <DemoHero />

        {/* Demo Form Section */}
        <DemoFormSection />

        {/* Client Logos Section */}
        <AboutClients />

        {/* FAQ Section */}
        <DemoFAQ />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

/**
 * Demo form section with card layout.
 * Contains the demo booking form with benefits list.
 */
function DemoFormSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* Left column: Benefits */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-zinc-900">
                What to Expect
              </h2>
              <p className="text-zinc-600">
                Get a personalized walkthrough of RadixHR tailored to your
                business needs.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Personalized Demo",
                  description:
                    "A guided tour of RadixHR features relevant to your industry and team size.",
                },
                {
                  title: "Expert Guidance",
                  description:
                    "Our product specialists will answer all your questions and show best practices.",
                },
                {
                  title: "Custom Solutions",
                  description:
                    "Learn how RadixHR can be configured to match your specific HR workflows.",
                },
                {
                  title: "No Obligation",
                  description:
                    "Explore RadixHR with no pressure. We're here to help you make the best decision.",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 transition-colors hover:bg-zinc-100/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#703a95] to-[#532b6e] text-lg font-bold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-zinc-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Demo Form */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:p-8">
            <h2 className="mb-6 text-lg font-semibold text-zinc-900">
              Request Your Demo
            </h2>
            <DemoBookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
