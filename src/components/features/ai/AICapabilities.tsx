"use client";

/**
 * AI Capabilities section showcasing the three pillars of RadixHR AI.
 * Displays Execute, Inform, and Comply capabilities with animated cards.
 */

import { motion } from "framer-motion";
import { Zap, MessageCircle, Shield, Bot } from "lucide-react";

/**
 * Capability data structure for each pillar card.
 * Defines the visual and content properties of each capability.
 */
interface Capability {
  icon: typeof Zap;
  title: string;
  subtitle: string;
  gradient: string;
  iconBg: string;
  examples: string[];
  sampleQuery: string;
  sampleResponse: string;
}

/**
 * The three main capabilities of RadixHR AI.
 * Each represents a core function: execution, information, and compliance.
 */
const CAPABILITIES: Capability[] = [
  {
    icon: Zap,
    title: "Execute",
    subtitle: "Get things done instantly",
    gradient: "from-emerald-500 to-teal-600",
    iconBg: "bg-emerald-500/10",
    examples: [
      "Run payroll calculations",
      "Generate reports",
      "Draft offer letters",
      "Process leave requests",
      "Create employee profiles",
    ],
    sampleQuery: "Run the December payroll",
    sampleResponse: "Done! December payroll processed for 45 employees.",
  },
  {
    icon: MessageCircle,
    title: "Inform",
    subtitle: "Instant answers to any question",
    gradient: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-500/10",
    examples: [
      "Check leave balances",
      "Find employee information",
      "Policy questions",
      "Company benefits",
      "Document status",
    ],
    sampleQuery: "How many days off does Sara have?",
    sampleResponse: "Sara has 12 annual leave days remaining.",
  },
  {
    icon: Shield,
    title: "Comply",
    subtitle: "UAE labor law expertise built-in",
    gradient: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-500/10",
    examples: [
      "Gratuity calculations",
      "WPS compliance checks",
      "Visa expiry alerts",
      "Contract requirements",
      "Labor law queries",
    ],
    sampleQuery: "Calculate Omar's gratuity",
    sampleResponse: "Based on 5 years service: AED 45,000 (Article 132)",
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
      staggerChildren: 0.15,
    },
  },
};

/**
 * Individual card animation variants.
 * Provides fade-in and slide-up effect for each card.
 */
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

/**
 * AICapabilities component - Three pillars section.
 * Showcases Execute, Inform, and Comply capabilities with interactive cards.
 */
export function AICapabilities() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center lg:mb-16"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            One assistant.{" "}
            <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
              Endless possibilities.
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            RadixHR AI understands your intent and takes action—whether you need
            tasks done, questions answered, or compliance ensured.
          </p>
        </motion.div>

        {/* Capability Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 lg:grid-cols-3"
        >
          {CAPABILITIES.map((capability) => (
            <motion.div
              key={capability.title}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-zinc-300 hover:shadow-lg"
            >
              {/* Gradient accent on hover */}
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${capability.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
              />

              {/* Icon */}
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${capability.iconBg}`}
              >
                <capability.icon
                  className={`h-6 w-6 bg-gradient-to-r ${capability.gradient} bg-clip-text`}
                  style={{
                    color:
                      capability.title === "Execute"
                        ? "#10b981"
                        : capability.title === "Inform"
                          ? "#3b82f6"
                          : "#8b5cf6",
                  }}
                />
              </div>

              {/* Title & Subtitle */}
              <h3 className="mb-1 text-xl font-bold text-zinc-900">
                {capability.title}
              </h3>
              <p className="mb-4 text-sm text-zinc-500">{capability.subtitle}</p>

              {/* Example List */}
              <ul className="mb-6 space-y-2">
                {capability.examples.map((example) => (
                  <li
                    key={example}
                    className="flex items-center gap-2 text-sm text-zinc-600"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
                    {example}
                  </li>
                ))}
              </ul>

              {/* Mini Chat Preview */}
              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                <div className="mb-2 flex items-start gap-2">
                  <div className="text-xs text-zinc-500">You:</div>
                  <div className="text-xs text-zinc-700">
                    {capability.sampleQuery}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#a855f7]">
                    <Bot className="h-3 w-3 text-white" />
                  </div>
                  <div className="text-xs text-zinc-700">
                    {capability.sampleResponse}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
