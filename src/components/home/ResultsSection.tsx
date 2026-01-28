"use client";

import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Check } from "lucide-react";

/**
 * Animated counter that counts up when in view.
 */
function AnimatedCounter({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 90, suffix: "%", label: "Less manual work" },
  { value: 2, suffix: "hrs", label: "Average payroll time" },
  { value: 100, suffix: "%", label: "WPS accuracy rate" },
  { value: 100, suffix: "+", label: "Integrations" },
];

const complianceItems = [
  "WPS Compliant",
  "MOHRE Ready",
  "UAE Labor Law",
];

/**
 * ROI Statistics and UAE Compliance section.
 */
export function ResultsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-5xl px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl lg:text-5xl">
            Trusted by growing teams
            <br />
            across the UAE
          </h2>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mb-2 text-5xl font-bold text-[#703a95] md:text-6xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Compliance badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {complianceItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700"
            >
              <Check className="h-4 w-4 text-[#703a95]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
