"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function TechHeroMockup() {
  return (
    <div className="rounded-3xl p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl shadow-xl"
      >
        <Image
          src="/images/scale-team.jpg"
          alt="Diverse tech team collaborating in a modern office"
          width={800}
          height={600}
          className="w-full h-auto object-cover"
        />
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="pt-24 pb-12 lg:pt-32 bg-gradient-to-b from-white via-[#fdf4ff] to-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#703a95]/5 px-4 py-1.5 text-sm font-medium text-[#703a95]">
              For High-Growth Tech Teams
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
              Scale your team, keep your culture.
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600">
              Attract top engineering talent, automate complex onboarding, and
              retain your best people with an HR experience that matches your
              innovation.
            </p>
          </div>
          <div className="relative">
            <TechHeroMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
