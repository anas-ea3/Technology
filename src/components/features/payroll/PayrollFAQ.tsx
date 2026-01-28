"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to payroll management features.
 * Addresses common questions about salary processing, WPS, approvals, and exports.
 */
export const payrollFaqItems = [
  {
    question: "How does salary calculation work?",
    answer:
      "RadixHR supports three calculation types: fixed amounts, percentage-based (of basic, gross, or CTC), and custom formulas. You can create unlimited salary components including earnings, deductions, and employer contributions. Each component can be configured as recurring or one-time, taxable or non-taxable.",
  },
  {
    question: "Can I manage different pay frequencies?",
    answer:
      "Yes, create payroll groups for different frequencies—monthly, weekly, biweekly, or semi-monthly. Each group can have its own pay period start day, payment date, and currency. Employees are assigned to groups based on their employment type or location.",
  },
  {
    question: "How do payroll approvals work?",
    answer:
      "Payroll runs follow a configurable workflow: Draft → Processing → Calculated → Approved → Paid. You can set up multi-level approval chains where different approvers sign off based on amount thresholds or department. Approval delegation is available for manager absences.",
  },
  {
    question: "What is WPS and how does RadixHR support it?",
    answer:
      "The UAE Wage Protection System (WPS) requires employers to pay salaries through approved banks and report to the Ministry of Human Resources. RadixHR automatically generates WPS-compliant SIF files, validates the 90% salary rule and 50% deduction limits, and tracks submission status.",
  },
  {
    question: "How are salary advances and loans handled?",
    answer:
      "Employees can request salary advances or loans through the self-service portal. Configured limits (based on salary multiple and tenure) are enforced automatically. Approved advances are tracked with repayment schedules and automatically deducted from future payroll until fully recovered.",
  },
  {
    question: "Can I generate payslips in Arabic?",
    answer:
      "Yes, RadixHR generates bilingual payslips in English and Arabic. Payslips can be automatically emailed to employees after payroll approval or downloaded from the self-service portal. You can customize which components appear on payslips and their display order.",
  },
  {
    question: "How does overtime calculation work?",
    answer:
      "Configure overtime based on your company policy—standard rate, holiday rate, and weekly-off rate multipliers. The system pulls attendance data automatically, calculates overtime hours, and applies the correct rates. Results flow directly into payroll without manual data entry.",
  },
  {
    question: "What reports are available for payroll?",
    answer:
      "RadixHR provides comprehensive payroll reports: payroll summaries, department-wise breakdowns, year-to-date earnings, bank file exports, WPS submission records, and tax reports. All reports can be exported to Excel or PDF and scheduled for automatic delivery.",
  },
];

/**
 * FAQ section for the Payroll Management feature page with accordion.
 * Addresses common questions about payroll processing and compliance.
 */
export function PayrollFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <FAQSchema items={payrollFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about payroll management in RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {payrollFaqItems.map((faq, index) => {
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
