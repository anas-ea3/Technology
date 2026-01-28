"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQSchema } from "@/components/seo";

/**
 * FAQ items specific to attendance and time tracking features.
 * Addresses common questions about clock-in methods, geofencing, and integrations.
 */
export const attendanceFaqItems = [
  {
    question: "How do employees clock in and out?",
    answer:
      "RadixHR offers multiple clock-in methods to suit your organization. Employees can use our mobile app with GPS verification and photo capture, log in through the web portal, use connected biometric devices (fingerprint, face recognition), or clock in at a shared kiosk. All methods sync instantly to the central attendance system.",
  },
  {
    question: "What happens if an employee forgets to clock in?",
    answer:
      "Employees can submit a missed punch request through the mobile app or web portal. The request includes the actual time and reason for the missed punch. HR or managers receive a notification to review and approve or reject the request. All corrections are logged in the audit trail for compliance.",
  },
  {
    question: "How does geofence attendance work?",
    answer:
      "You can define geographic boundaries (geofences) around your office locations with customizable radius. When employees attempt to clock in, the system verifies their GPS location. If they're within the geofence, the clock-in is accepted. If outside, the attempt is logged and can be flagged for review. This is ideal for ensuring on-site attendance.",
  },
  {
    question: "Can attendance integrate with our biometric devices?",
    answer:
      "Yes, RadixHR integrates with popular biometric hardware including fingerprint scanners, facial recognition systems, and access control devices. Attendance data from biometric devices is automatically synced to the platform in real-time. We support most major biometric hardware brands and can work with your IT team for custom integrations.",
  },
  {
    question: "How is attendance data synced to payroll?",
    answer:
      "Attendance data flows automatically to payroll calculations. Total hours worked, overtime, late arrivals, and early departures are all tracked and indexed. When you run payroll, the system uses this data to calculate wages accurately. No manual data entry or spreadsheet exports required—everything stays in sync automatically.",
  },
  {
    question: "What are lockout policies and how does attempts tracking work?",
    answer:
      "Lockout policies help prevent attendance fraud. You can configure the maximum number of clock-in attempts allowed (e.g., 3 attempts). If an employee exceeds this limit, their account is temporarily locked and HR is notified. Every attempt is logged with timestamp, location, device, and outcome—giving you complete visibility into attendance patterns.",
  },
  {
    question: "Can I customize attendance policies for my organization?",
    answer:
      "Yes, RadixHR allows you to create custom attendance policies tailored to your organization. Define working hours, grace periods for late arrivals, break durations, and minimum attendance requirements. You can create different policies for different departments, locations, or employee groups. Policies are automatically enforced and violations are flagged for HR review.",
  },
  {
    question: "How do overtime policies work?",
    answer:
      "You can configure overtime policies based on your organization's rules and local labor regulations. Set thresholds for daily and weekly overtime, define overtime multipliers (1.5x, 2x), and specify which hours qualify as overtime. The system automatically calculates overtime based on actual attendance data and applies it to payroll. You can also require manager approval for overtime before it's processed.",
  },
];

/**
 * FAQ section for the Attendance feature page with accordion.
 * Addresses common questions about time tracking and attendance management.
 */
export function AttendanceFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <FAQSchema items={attendanceFaqItems} />
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Common questions about attendance tracking in RadixHR.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {attendanceFaqItems.map((faq, index) => {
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
