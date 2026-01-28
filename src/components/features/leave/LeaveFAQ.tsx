"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to leave management features.
 * Addresses common questions about leave types, policies, approvals, and integrations.
 */
export const leaveFaqItems = [
  {
    question: "What types of leave can I configure?",
    answer:
      "RadixHR supports fully customizable leave types including annual leave, sick leave, maternity leave, paternity leave, bereavement leave, unpaid leave, and any custom types you need. Each leave type has its own color coding, entitlement rules, and policy settings. You can create unlimited leave types to match your organization's requirements.",
  },
  {
    question: "How do leave accruals work?",
    answer:
      "Leave accruals can be configured in three ways: Fixed (full entitlement granted at the start of the year), Monthly Accrued (balance increases each month based on your settings), or Unlimited (no balance tracking). You can set different accrual methods for different leave types. The system automatically calculates and updates balances based on your configuration.",
  },
  {
    question: "Can employees request half-day leave?",
    answer:
      "Yes, RadixHR fully supports half-day leave requests. Employees can specify whether they're taking the morning or afternoon off when submitting a request. Half-day requests are tracked separately and deducted as 0.5 days from the leave balance. This works with all leave types that have half-day support enabled.",
  },
  {
    question: "How does the approval workflow work?",
    answer:
      "When an employee submits a leave request, their direct manager receives an instant notification. The manager can approve or reject the request with a single click from the dashboard or mobile app. You can configure multi-level approval workflows where requests go through multiple approvers. All actions are logged with timestamps for a complete audit trail.",
  },
  {
    question: "What happens to unused leave at year end?",
    answer:
      "You control what happens to unused leave through carryover policies. Options include: no carryover (balance resets to zero), limited carryover (up to a maximum number of days), or full carryover (all unused days roll over). Carryover rules can be different for each leave type, and you can set expiry dates for carried-over leave.",
  },
  {
    question: "Can employees encash their leave balance?",
    answer:
      "Yes, RadixHR supports leave encashment where employees can convert unused leave days to cash. You can configure encashment limits (e.g., maximum 10 days per year), encashment rates, and which leave types are eligible. Encashment requests go through a separate approval workflow and integrate directly with payroll.",
  },
  {
    question: "How do leave policies differ by employee group?",
    answer:
      "You can create different leave policies for different employee groups based on department, job level, location, or years of service. For example, senior employees might receive more annual leave, or employees in specific departments might have different entitlements. Tiered allowances can be configured to automatically increase entitlements based on tenure.",
  },
  {
    question: "What notification channels are supported?",
    answer:
      "RadixHR integrates with WhatsApp, Gmail, Slack, and Microsoft Teams for notifications. Employees and managers receive instant updates about leave requests, approvals, rejections, and balance changes. You can configure which notifications go to which channels, and users can set their preferences. Calendar sync ensures team availability is always visible.",
  },
];

/**
 * FAQ section for the Leave Management feature page with accordion.
 * Addresses common questions about leave policies and workflows.
 */
export function LeaveFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <FAQSchema items={leaveFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about leave management in RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {leaveFaqItems.map((faq, index) => {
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
