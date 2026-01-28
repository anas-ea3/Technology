"use client";

import { motion } from "framer-motion";

/**
 * Blog page hero section with gradient background element.
 */
export function BlogHero() {
  return (
    <section className="relative bg-white pt-24 pb-12 lg:pt-32 lg:pb-16">
      <div className="relative mx-auto max-w-5xl px-6">
        {/* Gradient background behind title */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-64 w-[600px] rounded-full bg-gradient-to-r from-[#703a95]/20 via-[#ec4899]/15 to-[#8b5cf6]/20 blur-2xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative text-center"
        >
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            RadixHR Blog
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            HR knowledge for growing teams. Insights on best practices, payroll
            compliance, and building great workplaces.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
