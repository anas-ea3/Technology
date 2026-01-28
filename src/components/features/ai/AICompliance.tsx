"use client";

/**
 * AI Compliance section showcasing UAE labor law expertise.
 * Displays cards for gratuity, WPS, visa tracking, and leave entitlements.
 */

import { motion } from "framer-motion";
import { Calculator, CreditCard, FileCheck, CalendarDays, Shield } from "lucide-react";

/**
 * Compliance feature data structure.
 * Defines each compliance capability card's content.
 */
interface ComplianceFeature {
  icon: typeof Calculator;
  title: string;
  description: string;
  highlights: string[];
}

/**
 * UAE-specific compliance features RadixHR AI provides.
 * Covers key areas of UAE labor law that HR teams need to manage.
 */
const COMPLIANCE_FEATURES: ComplianceFeature[] = [
  {
    icon: Calculator,
    title: "Gratuity Calculator",
    description: "End of service calculations made simple",
    highlights: [
      "Automatic EOS calculations",
      "Limited vs unlimited contracts",
      "Real-time law updates",
    ],
  },
  {
    icon: CreditCard,
    title: "WPS Compliance",
    description: "Wage Protection System validation",
    highlights: [
      "90% salary rule checks",
      "50% deduction limits",
      "SIF file guidance",
    ],
  },
  {
    icon: FileCheck,
    title: "Visa & Labor Cards",
    description: "Never miss a renewal deadline",
    highlights: [
      "Expiry tracking & alerts",
      "Renewal requirements",
      "Document checklists",
    ],
  },
  {
    icon: CalendarDays,
    title: "Leave Entitlements",
    description: "UAE-compliant leave policies",
    highlights: [
      "Annual leave calculations",
      "Sick leave policies",
      "Maternity/paternity rules",
    ],
  },
];

/**
 * Container animation variants for staggered children.
 * Creates a cascade effect when cards enter the viewport.
 */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/**
 * Individual card animation variants.
 * Provides fade-in and slide-up effect for each card.
 */
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

/**
 * AICompliance component - UAE Labor Law section.
 * Showcases RadixHR AI's built-in knowledge of UAE regulations.
 */
export function AICompliance() {
  return (
    <section className="bg-gradient-to-b from-zinc-50 to-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center lg:mb-16"
        >
          {/* Badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#703a95]/20 bg-[#703a95]/5 px-4 py-1.5 text-sm font-medium text-[#703a95]">
              <Shield className="h-4 w-4" />
              UAE Compliance
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            UAE labor law expertise,{" "}
            <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
              built in
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            RadixHR AI is trained on UAE labor regulations to help you stay
            compliant without the complexity.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {COMPLIANCE_FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#703a95]/20 hover:shadow-md"
            >
              {/* Icon */}
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#703a95]/10 to-[#a855f7]/10">
                <feature.icon className="h-6 w-6 text-[#703a95]" />
              </div>

              {/* Title & Description */}
              <h3 className="mb-1 text-lg font-bold text-zinc-900">
                {feature.title}
              </h3>
              <p className="mb-4 text-sm text-zinc-500">{feature.description}</p>

              {/* Highlights */}
              <ul className="space-y-2">
                {feature.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2 text-sm text-zinc-600"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#703a95]" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
