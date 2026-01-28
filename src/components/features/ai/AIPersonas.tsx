"use client";

/**
 * AI Personas section showcasing who RadixHR AI helps.
 * Displays HR Teams, Employees, and Managers with their specific use cases.
 */

import { motion } from "framer-motion";
import { Users, User, Briefcase } from "lucide-react";

/**
 * Persona data structure for each user type.
 * Defines the visual and content properties for each persona card.
 */
interface Persona {
  icon: typeof Users;
  title: string;
  tagline: string;
  gradient: string;
  borderColor: string;
  useCases: string[];
}

/**
 * The three main personas that benefit from RadixHR AI.
 * Each represents a key user group with their specific needs.
 */
const PERSONAS: Persona[] = [
  {
    icon: Users,
    title: "HR Teams",
    tagline: "Your tireless HR partner",
    gradient: "from-[#703a95] to-[#a855f7]",
    borderColor: "group-hover:border-[#703a95]/30",
    useCases: [
      '"Run payroll while I focus on strategy"',
      '"Draft compliant offer letters"',
      '"Track all compliance deadlines"',
      '"Generate any report instantly"',
      '"Answer employee questions 24/7"',
    ],
  },
  {
    icon: User,
    title: "Employees",
    tagline: "Self-service made simple",
    gradient: "from-blue-500 to-indigo-600",
    borderColor: "group-hover:border-blue-500/30",
    useCases: [
      '"Check my leave balance anytime"',
      '"Understand my payslip"',
      '"Find company policies"',
      '"Track my requests"',
      '"Get answers without waiting"',
    ],
  },
  {
    icon: Briefcase,
    title: "Managers",
    tagline: "Team insights at your fingertips",
    gradient: "from-teal-500 to-emerald-600",
    borderColor: "group-hover:border-teal-500/30",
    useCases: [
      '"See who\'s available next week"',
      '"Review pending approvals"',
      '"Track team overtime"',
      '"Monitor attendance patterns"',
      '"Quick headcount reports"',
    ],
  },
];

/**
 * Container animation variants for staggered children.
 * Creates a cascade effect when persona cards enter the viewport.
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
 * AIPersonas component - Who it helps section.
 * Showcases the three main user groups and their specific use cases.
 */
export function AIPersonas() {
  return (
    <section className="bg-gradient-to-b from-white via-zinc-50 to-white py-16 lg:py-24">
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
            Built for{" "}
            <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
              everyone
            </span>{" "}
            in your organization
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            Whether you&apos;re in HR, an employee with questions, or a manager
            needing insights—RadixHR AI is here to help.
          </p>
        </motion.div>

        {/* Persona Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 lg:grid-cols-3"
        >
          {PERSONAS.map((persona) => (
            <motion.div
              key={persona.title}
              variants={cardVariants}
              className={`group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg ${persona.borderColor}`}
            >
              {/* Icon with gradient background */}
              <div
                className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${persona.gradient}`}
              >
                <persona.icon className="h-7 w-7 text-white" />
              </div>

              {/* Title & Tagline */}
              <h3 className="mb-1 text-xl font-bold text-zinc-900">
                {persona.title}
              </h3>
              <p className="mb-5 text-sm text-zinc-500">{persona.tagline}</p>

              {/* Use Cases */}
              <ul className="space-y-3">
                {persona.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-3 text-sm text-zinc-600"
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br ${persona.gradient}`}
                    />
                    <span className="italic">{useCase}</span>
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
