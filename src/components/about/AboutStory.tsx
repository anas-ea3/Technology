"use client";

import { motion } from "framer-motion";
import { Target, Eye, Rocket, Heart } from "lucide-react";

/**
 * About page story section displaying the company mission and vision.
 * Features visually rich cards with gradient accents.
 */
export function AboutStory() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/2 rounded-full bg-gradient-to-l from-[#703a95]/5 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            Our Story
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Built for businesses that{" "}
            <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
              value their people
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-zinc-600">
            RadixHR was founded with a simple yet powerful vision: to make HR
            management effortless for businesses of all sizes. We understand the
            challenges that growing companies face when managing their most
            valuable asset—their people.
          </p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
          >
            {/* Gradient accent */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-[#703a95]/20 to-transparent transition-transform group-hover:scale-150" />
            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#703a95] to-[#ec4899]" />

            <div className="relative">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#703a95] to-[#532b6e] shadow-lg">
                <Target className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-zinc-900">
                Our Mission
              </h3>
              <p className="text-zinc-600">
                To empower businesses with intelligent HR solutions that
                streamline operations, ensure compliance, and enable leaders to
                focus on what matters most—building great teams and growing
                their organizations.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
          >
            {/* Gradient accent */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-[#ec4899]/20 to-transparent transition-transform group-hover:scale-150" />
            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#ec4899] to-[#8b5cf6]" />

            <div className="relative">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ec4899] to-[#703a95] shadow-lg">
                <Eye className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-zinc-900">
                Our Vision
              </h3>
              <p className="text-zinc-600">
                To become the leading HR platform in the MENA region, known for
                innovation, reliability, and exceptional customer experience.
                We envision a future where every business has access to
                world-class HR technology.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Company Description - Full Width Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#703a95] to-[#532b6e] p-8 lg:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                  <Rocket className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-wider text-white/60">
                  Our Journey
                </span>
              </div>
              <p className="mb-4 text-white/90">
                Based in Dubai, RadixHR has grown from a small team with big
                dreams to a trusted partner for businesses across the GCC
                region. Our platform combines cutting-edge technology with deep
                understanding of local regulations, making HR management not
                just easier, but smarter.
              </p>
              <p className="text-white/80">
                We believe that great HR software should be intuitive, powerful,
                and accessible. That&apos;s why we&apos;ve built RadixHR to
                handle everything from payroll processing and attendance
                tracking to performance management and AI-powered insights—all
                in one unified platform designed for the modern workplace.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:w-64">
              <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-pink-300" />
                  <div>
                    <div className="text-lg font-bold text-white">Customer First</div>
                    <div className="text-sm text-white/60">Always</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <Rocket className="h-5 w-5 text-amber-300" />
                  <div>
                    <div className="text-lg font-bold text-white">Growing Fast</div>
                    <div className="text-sm text-white/60">Across GCC</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
