"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to the demo booking process.
 * Exported for use with FAQSchema structured data.
 */
export const demoFaqItems = [
  {
    question: "How long is the demo?",
    answer:
      "Our demos typically last 30-45 minutes. We tailor the session to your specific needs, so you'll see the features most relevant to your business. We also leave time for questions at the end.",
  },
  {
    question: "Who should attend the demo?",
    answer:
      "We recommend including HR managers, payroll administrators, and any decision-makers who will be evaluating the platform. The more stakeholders involved, the better we can address everyone's needs and questions.",
  },
  {
    question: "Is there any cost or commitment?",
    answer:
      "No, the demo is completely free with no obligation. It's simply an opportunity for you to see RadixHR in action and determine if it's the right fit for your organization.",
  },
  {
    question: "What will be covered in the demo?",
    answer:
      "We'll walk you through the core features including payroll processing, attendance tracking, leave management, employee self-service portal, and reporting. We customize the demo based on your industry and specific pain points.",
  },
  {
    question: "Can I see features specific to my industry?",
    answer:
      "Absolutely! During the demo, we'll focus on features and workflows relevant to your industry. Whether you're in retail, hospitality, construction, or professional services, we'll show you how RadixHR handles your unique requirements.",
  },
  {
    question: "How soon can I schedule a demo?",
    answer:
      "We typically respond within 24 hours to schedule your demo. Most demos can be arranged within 2-3 business days, depending on your availability. We offer flexible scheduling to accommodate different time zones.",
  },
];

/**
 * FAQ section for the demo page with accordion.
 * Addresses common questions about the demo booking process.
 */
export function DemoFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-zinc-50 py-20">
      <FAQSchema items={demoFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Demo FAQ
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about scheduling your RadixHR demo.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {demoFaqItems.map((faq, index) => {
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
