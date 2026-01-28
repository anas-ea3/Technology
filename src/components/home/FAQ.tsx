"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items for the homepage.
 * Exported for use with FAQSchema structured data.
 */
export const faqItems = [
  {
    question: "What is RadixHR?",
    answer:
      "RadixHR is an all-in-one HR and payroll platform designed for businesses in the UAE. It helps you manage payroll, attendance, leave, employee records, documents, and compliance—all from a single dashboard.",
  },
  {
    question: "Is RadixHR compliant with UAE labor laws and WPS?",
    answer:
      "Yes, RadixHR is fully compliant with UAE labor laws, WPS (Wage Protection System), and MOHRE requirements. The platform automatically calculates end-of-service benefits, gratuity, and statutory deductions according to the latest regulations.",
  },
  {
    question: "How long does it take to get started?",
    answer:
      "Most companies are up and running within 24 hours. You can import your employee data from Excel or CSV, configure your payroll settings, and start processing. Our onboarding team provides free setup assistance.",
  },
  {
    question: "Can I manage multiple branches or locations?",
    answer:
      "Yes, RadixHR supports multi-location management out of the box. You can configure different policies, shifts, and approval workflows for each location while maintaining centralized reporting.",
  },
  {
    question: "Does RadixHR integrate with other tools?",
    answer:
      "RadixHR integrates with popular accounting software, banking systems, and business tools. We support direct bank transfers for payroll, and our API allows custom integrations.",
  },
  {
    question: "Can I migrate from my current system?",
    answer:
      "Yes, we offer free data migration assistance. You can easily import employee data from Excel, CSV, or directly from other HR systems. Our onboarding team will guide you through the entire process to ensure a seamless transition with zero data loss.",
  },
];

/**
 * FAQ section with clean accordion.
 * Includes FAQSchema structured data for search engine optimization.
 */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <FAQSchema items={faqItems} />
      <div className="mx-auto max-w-3xl px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl lg:text-5xl">
            Frequently asked
            <br />
            questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Everything you need to know about RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqItems.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="rounded-2xl border border-zinc-200 bg-white overflow-hidden"
              >
                {/* Question */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <h3 className="font-medium text-zinc-900 pr-4">
                    {faq.question}
                  </h3>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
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
                        <p className="text-zinc-500 leading-relaxed">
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
            Still have questions?{" "}
            <a
              href="mailto:support@radixhr.io"
              className="text-[#703a95] font-medium hover:underline"
            >
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
