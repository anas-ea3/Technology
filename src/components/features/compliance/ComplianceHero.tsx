"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

/**
 * Hero section for the Compliance Management feature page.
 * Displays the page title and subtitle with purple gradient background.
 */
export function ComplianceHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdf4ff] to-white pt-24 pb-16 lg:pt-32 lg:pb-20">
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
            <ShieldCheck className="h-4 w-4" />
            Compliance Management
          </span>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Stay compliant{" "}
            <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
              with confidence
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            Automate policy tracking, document management, and audit trails—ensure
            your organization meets UAE labor laws and industry regulations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
