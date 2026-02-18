"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How do you vet data candidates?",
    answer:
      "We strictly vet all candidates through technical assessments that test SQL, Python/R proficiency, and problem-solving skills. We also evaluate soft skills and English proficiency to ensure seamless integration with your team.",
  },
  {
    question: "Is client data secure with remote workers?",
    answer:
      "Yes. We implement strict security measures including background checks, mandatory MDM (Mobile Device Management) for all provided equipment, and enforceable NDAs. We also help you set up secure access tunnels and VPNs.",
  },
  {
    question: "Do you handle equipment for high-performance computing?",
    answer:
      "Absolutely. You can specify the hardware specs (e.g., high-RAM laptops, specific GPUs) during the hiring process, and we handle the procurement, configuration, and shipping to the candidate's location.",
  },
  {
    question: "Can I hire for short-term projects?",
    answer:
      "Yes, RadixHR supports both long-term full-time employment and short-term contract work. This is perfect for specific data migration projects, model training phases, or covering parental leave.",
  },
  {
    question: "What specific roles can I hire for?",
    answer:
      "We specialize in the full data lifecycle: Data Engineers, Analytics Engineers, Data Scientists, Machine Learning Engineers, BI Analysts, and Database Administrators.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8fafc] py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Common questions about building your data team with RadixHR.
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
                  <ChevronUp className="h-5 w-5 text-[#0ea5e9]" />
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
