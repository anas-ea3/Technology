"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Can I manage contractors and full-time employees together?",
    answer:
      "Yes. RadixHR is built for the modern workforce. You can manage full-time employees, contractors, freelancers, and consultants in a single dashboard, with different onboarding flows and document requirements for each.",
  },
  {
    question: "How does RadixHR help with IP protection?",
    answer:
      "We integrate IP assignment and NDA signing directly into the onboarding flow. You can customize these documents based on role or location, ensuring your intellectual property is protected from day one without manual follow-up.",
  },
  {
    question: "Is the platform suitable for remote-first companies?",
    answer:
      "Absolutely. Our platform is designed for distributed teams. We support multi-currency payroll, location-specific holidays, and digital document management, making it easy to manage a workforce spread across different time zones and jurisdictions.",
  },
  {
    question: "Does RadixHR integrate with tools like Slack or Jira?",
    answer:
      "We are currently rolling out integrations with popular tech tools. Our goal is to fit seamlessly into your existing workflow, allowing you to handle approvals and notifications directly where your team works.",
  },
  {
    question: "Can we customize the onboarding checklist for developers?",
    answer:
      "Yes, you can create role-specific onboarding checklists. for developers, this might include GitHub access, equipment provisioning, and dev environment setup, while sales hires might have a completely different set of tasks.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#faf7f5] py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Everything you need to know about managing your tech team with
            RadixHR.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-2xl bg-white border border-zinc-200 shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-lg font-medium text-zinc-900">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-[#703a95]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-zinc-400" />
                )}
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 text-zinc-600 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
