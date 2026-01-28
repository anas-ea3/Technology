"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to gratuity calculator and UAE Labour Law.
 * Addresses common questions about gratuity eligibility, calculation, taxation, and payment rules.
 */
export const gratuityFaqItems = [
  {
    question: "Who is eligible for gratuity in UAE?",
    answer: "Under UAE Labour Law, employees who have completed at least one year of continuous service with an employer are eligible for gratuity. Employees who resign before completing one year are not entitled to gratuity pay. The gratuity must be paid within 14 days of the end of employment contract.",
  },
  {
    question: "What is the gratuity calculation formula in UAE?",
    answer: "For employees with 1-5 years of service: 21 days' basic salary for each year of service. For employees with more than 5 years of service: 21 days' basic salary for the first 5 years, plus 30 days' basic salary for each additional year. The total gratuity cannot exceed 2 years of total basic salary.",
  },
  {
    question: "Is gratuity taxable in UAE?",
    answer: "No, gratuity is not taxable in the UAE. The UAE does not impose income tax on individuals, including end-of-service benefits. This applies to both private sector and government employees. Your full gratuity amount is tax-free.",
  },
  {
    question: "What is the maximum gratuity limit in UAE?",
    answer: "According to UAE Labour Law, the maximum gratuity payable cannot exceed 2 years of total basic salary. This cap is in place regardless of how many years an employee has served beyond the calculation period.",
  },
  {
    question: "How long does an employer have to pay gratuity in UAE?",
    answer: "UAE employers are required by law to pay gratuity within 14 days from the date of termination of the employment contract. Failure to pay on time can result in legal penalties and additional compensation owed to the employee.",
  },
  {
    question: "What is included in basic salary for gratuity calculation?",
    answer: "Basic salary typically includes the fixed monthly compensation agreed in the employment contract. It does not usually include allowances such as housing, transport, or other variable components unless these are explicitly part of the basic salary in your contract.",
  },
  {
    question: "What is the notice period for gratuity calculation in UAE?",
    answer: "The notice period does not affect gratuity calculation. Gratuity is calculated based on your actual years of service, regardless of whether you served the notice period or not. However, failing to serve the required notice period may allow the employer to make deductions from your gratuity.",
  },
  {
    question: "Can an employer deny gratuity in UAE?",
    answer: "An employer cannot deny gratuity to eligible employees who have completed at least one year of service. However, gratuity may be denied if the employee is terminated for serious misconduct such as fraud, theft, or violence, as per Article 44 of UAE Labour Law.",
  },
  {
    question: "How is gratuity calculated for less than a year of service in UAE?",
    answer: "Employees who resign before completing one year of service are generally not entitled to gratuity. However, if the employer terminates the contract without valid cause, the employee may be entitled to compensation as per UAE Labour Law.",
  },
  {
    question: "What is the difference between gratuity for limited and unlimited contracts in UAE?",
    answer: "Under the new UAE Labour Law, there is no significant difference in gratuity calculation between limited and unlimited contracts. Both types follow the same gratuity calculation formula based on years of service and basic salary.",
  },
];

/**
 * FAQ section for the Gratuity Calculator page with accordion.
 * Addresses common questions about UAE gratuity calculation and Labour Law.
 */
export function GratuityFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-12 lg:py-14">
      <FAQSchema items={gratuityFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about gratuity calculation in UAE.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {gratuityFaqItems.map((faq, index) => {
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
