"use client";

/**
 * AI Availability section showcasing 24/7 uptime and performance.
 * Dark themed section with glowing stats and feature highlights.
 */

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock, Zap, Shield } from "lucide-react";

/**
 * Generates particles for the background animation.
 * Creates subtle floating effect in the dark section.
 */
function generateParticles(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));
}

/**
 * Stat data structure for the metrics display.
 * Defines each statistic's value and label.
 */
interface Stat {
  value: string;
  label: string;
  icon: typeof Clock;
}

/**
 * Performance statistics showcasing RadixHR AI reliability.
 * Highlights availability, speed, uptime, and usage metrics.
 */
const STATS: Stat[] = [
  { value: "24/7", label: "Available", icon: Clock },
  { value: "Instant", label: "No Waiting", icon: Zap },
  { value: "99.9%", label: "Uptime", icon: Shield },
];

/**
 * Feature highlight data structure.
 * Short benefits of the always-on AI assistant.
 */
const FEATURES = [
  "Instant responses, no waiting",
  "Works on holidays and weekends",
  "Handles multiple queries simultaneously",
  "Never forgets, always consistent",
];

/**
 * Container animation variants for staggered children.
 * Creates cascade effect for stats entering viewport.
 */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/**
 * Individual stat animation variants.
 * Provides scale and fade effect for each stat card.
 */
const statVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

/**
 * AIAvailability component - 24/7 availability showcase.
 * Dark themed section highlighting always-on AI support.
 */
export function AIAvailability() {
  const [isMounted, setIsMounted] = useState(false);
  const particles = useMemo(() => generateParticles(30), []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0a0a0f] py-16 lg:py-24">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(112, 58, 149, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(112, 58, 149, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(112, 58, 149, 0.15) 0%, transparent 60%)",
        }}
      />

      {/* Floating Particles */}
      {isMounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
                backgroundColor: "#a855f7",
                boxShadow: `0 0 ${particle.size * 2}px #a855f7`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Always on.{" "}
            <span className="bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
              Never takes a day off.
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-white/60">
            Your HR questions don&apos;t wait for business hours. Neither does
            RadixHR AI.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 grid grid-cols-3 gap-4"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={statVariants}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-colors hover:border-white/20"
            >
              <stat.icon className="mx-auto mb-3 h-6 w-6 text-[#a855f7]" />
              <div className="mb-1 text-3xl font-bold text-white lg:text-4xl">
                {stat.value}
              </div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {FEATURES.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 text-sm text-white/70"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
              {feature}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
