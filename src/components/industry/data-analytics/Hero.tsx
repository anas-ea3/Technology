"use client";

import { motion } from "framer-motion";

export function DataHeroMockup() {
  return (
    <div className="rounded-3xl p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white shadow-sm"
      >
        {/* Data Dashboard Mockup */}
        <div className="flex flex-col">
          <div className="border-b border-zinc-100 bg-zinc-50 px-4 py-2 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <div className="ml-2 px-3 py-0.5 bg-white rounded text-[10px] text-zinc-400 font-mono flex-1">
              radixhr-analytics
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex gap-4">
              <div className="w-1/3 space-y-2">
                <div className="h-24 rounded-lg bg-blue-50 border border-blue-100 p-3">
                  <div className="h-2 w-16 bg-blue-200 rounded mb-2"></div>
                  <div className="flex items-end gap-1 h-12">
                    <div className="w-2 bg-blue-300 rounded-t h-6"></div>
                    <div className="w-2 bg-blue-300 rounded-t h-8"></div>
                    <div className="w-2 bg-blue-300 rounded-t h-4"></div>
                    <div className="w-2 bg-blue-300 rounded-t h-10"></div>
                    <div className="w-2 bg-blue-300 rounded-t h-7"></div>
                  </div>
                </div>
                <div className="h-16 rounded-lg bg-zinc-50 border border-zinc-100"></div>
              </div>
              <div className="w-2/3 space-y-2">
                <div className="h-8 rounded md:w-3/4 bg-zinc-100"></div>
                <div className="h-32 rounded bg-zinc-50 border border-zinc-100 p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-400"></div>
                    <div className="space-y-1">
                      <div className="h-2 w-24 bg-zinc-200 rounded"></div>
                      <div className="h-1.5 w-16 bg-zinc-100 rounded"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-zinc-100">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-400 to-violet-400"></div>
                    <div className="space-y-1">
                      <div className="h-2 w-20 bg-zinc-200 rounded"></div>
                      <div className="h-1.5 w-12 bg-zinc-100 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="pt-24 pb-12 lg:pt-32 bg-gradient-to-b from-white via-[#f0f9ff] to-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0ea5e9]/5 px-4 py-1.5 text-sm font-medium text-[#0ea5e9]">
              For High-Performance Data Teams
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
              Build data teams without borders.
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600">
              Hire the world's best data scientists, analysts, and engineers. We
              handle the compliance, payload, and onboarding so you can focus on
              insights.
            </p>
          </div>
          <div className="relative">
            <DataHeroMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
