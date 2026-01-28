"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Linear-style Hero section with left-aligned layout.
 * Responsive design with optimized mobile spacing.
 */
export function Hero() {
  return (
    <div className="relative bg-white">
      <div className="mx-auto max-w-5xl px-6">
        {/* ========== DESKTOP LAYOUT ========== */}
        <div className="hidden md:block">
          {/* Top spacer - matches navbar height + extra breathing room */}
          <div style={{ height: "150px" }} />

          {/* Headline */}
          <h1>
            <span className="sr-only">
              RadixHR - Automate HR, payroll, and compliance all in one place
            </span>
            <span className="block max-w-[900px] text-[3.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-zinc-900 lg:text-[4.5rem]">
              Automate{" "}
              <span className="bg-gradient-to-r from-[#703a95] to-[#8b4db8] bg-clip-text text-transparent">
                HR, payroll,
              </span>{" "}
              and compliance—all in one place
            </span>
          </h1>

          {/* Spacer */}
          <div style={{ height: "24px" }} />

          {/* Subtitle */}
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-500 md:text-xl">
            From WPS-compliant payroll to smart attendance tracking, RadixHR
            handles your entire HR workflow. Save hours every week with
            AI-powered automation and real-time insights.
          </p>

          {/* Spacer */}
          <div style={{ height: "30px" }} />

          {/* CTA buttons */}
          <div className="flex items-center gap-4">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#703a95] to-[#532b6e] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:shadow-md hover:shadow-[#703a95]/20"
            >
              Book a demo
            </Link>
            <Link
              href="/features/ai"
              className="inline-flex items-center text-sm text-zinc-500 transition-colors hover:text-zinc-900"
            >
              <span>New: RadixHR AI</span>
              <ChevronRight className="h-4 w-4 text-zinc-400" />
            </Link>
          </div>

          {/* Bottom spacer */}
          <div style={{ height: "60px" }} />
        </div>

        {/* ========== MOBILE LAYOUT ========== */}
        <div className="block md:hidden">
          {/* Top spacer - navbar height (64px) + breathing room */}
          <div style={{ height: "100px" }} />

          {/* Headline */}
          <h1>
            <span className="sr-only">
              RadixHR - Automate HR, payroll, and compliance all in one place
            </span>
            <span className="block text-[2.5rem] font-bold leading-[1.1] tracking-[-0.02em] text-zinc-900">
              Automate{" "}
              <span className="bg-gradient-to-r from-[#703a95] to-[#8b4db8] bg-clip-text text-transparent">
                HR & payroll
              </span>
              —all in one place
            </span>
          </h1>

          {/* Spacer - headline to subtitle */}
          <div style={{ height: "16px" }} />

          {/* Subtitle */}
          <p className="text-[15px] leading-[1.6] text-zinc-500">
            WPS-compliant payroll, smart attendance, and AI-powered automation.
            Save hours every week with RadixHR.
          </p>

          {/* Spacer - subtitle to CTA */}
          <div style={{ height: "28px" }} />

          {/* CTA buttons - row layout */}
          <div className="flex flex-row items-center gap-4">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#703a95] to-[#532b6e] px-6 py-3 text-[15px] font-medium text-white shadow-sm transition-all hover:shadow-md hover:shadow-[#703a95]/20"
            >
              Book a demo
            </Link>
            <Link
              href="/features/ai"
              className="inline-flex items-center text-[14px] text-zinc-500 transition-colors hover:text-zinc-900"
            >
              <span>New: RadixHR AI</span>
              <ChevronRight className="ml-0.5 h-4 w-4 text-zinc-400" />
            </Link>
          </div>

          {/* Bottom spacer */}
          <div style={{ height: "48px" }} />
        </div>
      </div>
    </div>
  );
}
