"use client";

import { motion } from "framer-motion";
import { Users, Building2, Globe } from "lucide-react";

/**
 * Stat item for the hero section.
 */
interface StatItem {
  icon: typeof Users;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: Globe, value: "GCC", label: "Regional Presence" },
  { icon: Users, value: "24/7", label: "Customer Support" },
  { icon: Building2, value: "2018", label: "Founded" },
];

/**
 * About page hero section with gradient background and stats.
 * Displays the page title, tagline, and key company statistics.
 */
export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdf4ff] to-white pt-24 pb-16 lg:pt-32 lg:pb-24">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        {/* Gradient blob */}
        <div className="absolute left-1/2 top-20 h-96 w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#703a95]/20 via-[#ec4899]/15 to-[#8b5cf6]/20 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(#703a95 1px, transparent 1px),
              linear-gradient(90deg, #703a95 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Badge */}
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#703a95]/20 bg-[#703a95]/5 px-4 py-1.5 text-sm font-medium text-[#703a95]">
            <Building2 className="h-4 w-4" />
            About Us
          </span>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Transforming HR for the{" "}
            <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
              Modern Workplace
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            RadixHR empowers businesses across the UAE and GCC with intelligent
            HR solutions that simplify operations and unlock growth.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-3 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm"
            >
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-[#703a95]/10 to-transparent" />
              <div className="relative">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#703a95]/10">
                  <stat.icon className="h-6 w-6 text-[#703a95]" />
                </div>
                <div className="text-2xl font-bold text-zinc-900 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-zinc-500">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
