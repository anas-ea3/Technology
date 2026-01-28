"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to reports and analytics features.
 * Addresses common questions about built-in reports, AI features, and exports.
 */
export const reportsFaqItems = [
  {
    question: "What reports come built-in with RadixHR?",
    answer:
      "RadixHR includes 25+ pre-built reports covering employee data (headcount, directory, tenure), attendance (daily logs, summary, overtime), leave (balances, history, trends), payroll (register, breakdown, YTD), and compliance (visa expiry, document status). Each report is ready to use with no setup required.",
  },
  {
    question: "How does the AI report builder work?",
    answer:
      "Simply describe what you want in plain English—like \"Show me employees who joined this year by department\" or \"Compare overtime hours across locations for Q4.\" RadixHR AI understands your request, identifies the relevant data, and generates the report automatically. You can refine results by asking follow-up questions.",
  },
  {
    question: "What export formats are supported?",
    answer:
      "Reports can be exported in PDF (formatted with your company branding), Excel (full data with formulas preserved), and CSV (raw data for integration with other tools). Each format is optimized for its intended use—PDFs for sharing, Excel for analysis, CSV for data processing.",
  },
  {
    question: "Can I schedule automatic report delivery?",
    answer:
      "Yes, any report can be scheduled for automatic delivery via email. Choose daily, weekly, or monthly frequency, select recipients from your team, and set the preferred format. Scheduled reports run automatically and arrive in inboxes without manual intervention.",
  },
  {
    question: "How do analytics dashboards work?",
    answer:
      "The analytics dashboard provides real-time visibility into key HR metrics—headcount trends, attendance patterns, leave utilization, payroll costs, and more. Interactive charts let you drill down into any metric. Dashboards update automatically as data changes throughout the day.",
  },
  {
    question: "Can I create custom reports without AI?",
    answer:
      "Yes, RadixHR includes a visual report builder for those who prefer a hands-on approach. Select data fields, apply filters, choose groupings, and design the layout. Custom reports can be saved for reuse and shared with team members.",
  },
  {
    question: "Are reports filtered by user permissions?",
    answer:
      "Absolutely. Reports respect your role-based access control settings. Managers only see data for their team members, department heads see their department, and HR admins see company-wide data. This ensures sensitive information stays protected.",
  },
  {
    question: "Can I compare data across time periods?",
    answer:
      "Yes, most reports support period comparison—compare this month to last month, this quarter to same quarter last year, or any custom date ranges. Trend analysis helps you spot patterns and measure the impact of HR initiatives over time.",
  },
];

/**
 * FAQ section for the Reports & Analytics feature page with accordion.
 * Addresses common questions about reporting capabilities.
 */
export function ReportsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <FAQSchema items={reportsFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about reports and analytics in RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {reportsFaqItems.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white"
              >
                {/* Question */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <h3 className="pr-4 font-medium text-zinc-900">
                    {faq.question}
                  </h3>
                  <span
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-[#703a95] text-white"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5">
                        <p className="leading-relaxed text-zinc-500">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Contact prompt */}
        <div className="mt-10 text-center">
          <p className="text-zinc-500">
            Have more questions?{" "}
            <a
              href="mailto:hello@radixhr.com"
              className="font-medium text-[#703a95] hover:underline"
            >
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
