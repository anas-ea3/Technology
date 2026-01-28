"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to employee management features.
 * Addresses common questions about employee data and workflows.
 */
export const employeesFaqItems = [
  {
    question: "How do I import existing employees?",
    answer:
      "RadixHR supports bulk import from Excel and CSV files. Simply download our template, fill in your employee data, and upload it through the import wizard. The system will validate your data and flag any issues before completing the import. You can also map custom fields to match your existing data structure.",
  },
  {
    question: "Can I customize employee profile fields?",
    answer:
      "Yes, RadixHR offers fully customizable profile fields. You can add custom fields for text, numbers, dates, dropdowns, and file uploads. Create field groups to organize related information and set fields as required or optional. Custom fields are searchable and can be included in reports.",
  },
  {
    question: "How does the onboarding workflow work?",
    answer:
      "When you add a new employee, RadixHR automatically triggers your configured onboarding workflow. This includes task checklists for HR, IT, and the new hire, document collection, training assignments, and welcome notifications. You can customize workflows by department, role, or location, and track progress in real-time.",
  },
  {
    question: "Can employees update their own information?",
    answer:
      "Yes, through the employee self-service portal. Employees can update personal details, emergency contacts, and bank information. Changes can be configured to require manager or HR approval before taking effect. You control which fields employees can edit and which require approval.",
  },
  {
    question: "How are documents stored and secured?",
    answer:
      "All documents are stored securely with role-based access controls. You can set permissions by role, department, or individual to ensure only authorized users can view sensitive files. Documents are stored in compliance with UAE data protection regulations. Automatic retention policies help you maintain compliance by archiving or deleting documents based on your rules.",
  },
  {
    question: "Can I set up approval workflows for employee changes?",
    answer:
      "RadixHR supports multi-level approval workflows for sensitive changes. Configure approval chains for salary changes, promotions, department transfers, and terminations. Approvers receive notifications and can approve from email or mobile. Full audit trails track who approved what and when.",
  },
];

/**
 * FAQ section for the Employees feature page with accordion.
 * Addresses common questions about employee management capabilities.
 */
export function EmployeesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <FAQSchema items={employeesFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about employee management in RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {employeesFaqItems.map((faq, index) => {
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
