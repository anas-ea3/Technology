"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to compliance management features.
 * Addresses common questions about UAE labor law compliance, WPS, and regulatory requirements.
 */
export const complianceFaqItems = [
  {
    question: "What UAE labor law requirements does RadixHR help with?",
    answer:
      "RadixHR is built specifically for UAE compliance requirements including WPS (Wage Protection System) reporting, visa and Emirates ID tracking, labor contract management, end-of-service gratuity calculations, leave entitlements per UAE labor law, and working hours regulations. The system automatically applies UAE-specific rules and generates compliant documentation.",
  },
  {
    question: "How does RadixHR handle WPS compliance?",
    answer:
      "RadixHR generates WPS-compliant salary files (SIF files) that can be directly uploaded to your bank. The system validates employee data against MOHRE requirements, ensures salary amounts match contract values, and maintains records for audit purposes. You'll receive alerts if any employee data is incomplete or non-compliant before generating the file.",
  },
  {
    question: "Can RadixHR track visa and document expirations?",
    answer:
      "Yes, RadixHR automatically tracks expiration dates for visas, Emirates IDs, labor cards, medical fitness certificates, and any custom documents you configure. The system sends automated reminders at configurable intervals (e.g., 90, 60, 30 days before expiry) to both HR and employees, ensuring renewals are never missed.",
  },
  {
    question: "How are end-of-service gratuity calculations handled?",
    answer:
      "RadixHR calculates gratuity according to UAE labor law based on the employee's contract type (limited/unlimited), years of service, basic salary, and termination reason. The system handles both old and new labor law calculations, prorates for partial years, and generates detailed breakdowns for employee final settlements.",
  },
  {
    question: "Does RadixHR support multi-country compliance?",
    answer:
      "Yes, RadixHR supports compliance rules for multiple GCC countries. You can configure country-specific settings for leave entitlements, working hours, overtime calculations, and statutory requirements. Each employee is assigned to a country profile, and the system automatically applies the correct rules based on their work location.",
  },
  {
    question: "How does the audit trail work for compliance?",
    answer:
      "Every action in RadixHR is logged with full details including timestamp, user, IP address, and before/after values. This creates a complete audit trail for labor inspections and internal audits. You can generate audit reports filtered by date range, employee, action type, or user, and export them in PDF or Excel format.",
  },
];

/**
 * FAQ section for the Compliance feature page with accordion.
 * Addresses common questions about UAE labor law and regulatory compliance.
 */
export function ComplianceFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <FAQSchema items={complianceFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about compliance management in RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {complianceFaqItems.map((faq, index) => {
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
