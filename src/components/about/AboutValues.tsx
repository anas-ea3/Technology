"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  Sparkles,
  Users,
  Shield,
  Award,
  Handshake,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Value item definition.
 */
interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

/**
 * Core company values data.
 */
const values: Value[] = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Continuously improving with AI-powered solutions that push the boundaries of what HR software can do.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Sparkles,
    title: "Simplicity",
    description:
      "Making HR management effortless through intuitive design and streamlined workflows.",
    gradient: "from-[#703a95] to-[#ec4899]",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Your success is our priority. We listen, adapt, and deliver solutions that truly meet your needs.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "Transparent and ethical practices in everything we do, building trust through honesty.",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Delivering quality in every feature, every interaction, and every line of code.",
    gradient: "from-[#ec4899] to-[#8b5cf6]",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    description:
      "Working together—with our team, partners, and customers—for better outcomes.",
    gradient: "from-indigo-500 to-purple-500",
  },
];

/**
 * About page values section displaying core company values in a grid.
 * Features animated cards with gradient icons and hover effects.
 */
export function AboutValues() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdf4ff] to-white py-16 lg:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-0 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#703a95]/5 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            What We Stand For
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Our Core Values
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            The principles that guide everything we do at RadixHR.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#703a95]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative">
                {/* Icon with gradient background */}
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${value.gradient} shadow-lg`}
                >
                  <value.icon className="h-6 w-6 text-white" />
                </div>

                <h3 className="mb-2 text-lg font-bold text-zinc-900">
                  {value.title}
                </h3>
                <p className="text-sm text-zinc-600">{value.description}</p>
              </div>

              {/* Bottom accent line */}
              <div
                className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${value.gradient} transition-all group-hover:w-full`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
