"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

export interface FeatureRowProps {
  title: string;
  bullets: string[];
  mockup: React.ReactNode;
  reverse: boolean;
  subtitle?: string;
}

export function FeatureRow({
  title,
  bullets,
  mockup,
  reverse,
  subtitle = "RadixHR for tech companies",
}: FeatureRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`grid items-center gap-12 lg:gap-16 ${
        reverse
          ? "lg:grid-cols-[2fr_3fr] lg:[&>*:first-child]:order-2"
          : "lg:grid-cols-[3fr_2fr]"
      }`}
    >
      {/* Mockup */}
      <div>{mockup}</div>

      {/* Content */}
      <div>
        {/* Badge */}
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#703a95]/5 px-4 py-1.5 text-sm font-medium text-[#703a95]">
          {subtitle}
        </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          {title}
        </h2>

        <div className="space-y-4 pb-4">
          {bullets.map((bullet, index) => (
            <p key={index} className="text-sm leading-relaxed text-zinc-600">
              {bullet}
            </p>
          ))}
        </div>
        <div className="mb-4">
          <Link
            href="/book-demo"
            className="rounded-full bg-gradient-to-r from-[#703a95] to-[#532b6e] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:shadow-md hover:shadow-[#703a95]/20"
          >
            Book a Demo
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default FeatureRow;
