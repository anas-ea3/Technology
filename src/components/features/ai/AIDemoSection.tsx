"use client";

/**
 * AI Demo Section with dark theme matching the hero.
 * Custom CTA section for the AI page with booking form.
 */

import { motion } from "framer-motion";
import { Bot, MessageCircle, Shield, Zap } from "lucide-react";
import { DemoBookingForm } from "@/components/demo";

/**
 * Demo benefit data structure.
 * Highlights what users will experience in the demo.
 */
interface DemoBenefit {
  icon: typeof Bot;
  title: string;
  description: string;
}

/**
 * Benefits users get from the AI demo.
 * Showcases the personalized demo experience.
 */
const DEMO_BENEFITS: DemoBenefit[] = [
  {
    icon: Bot,
    title: "Live AI Demonstration",
    description: "See RadixHR AI respond to your questions in real-time.",
  },
  {
    icon: MessageCircle,
    title: "Your HR Questions Answered",
    description: "Ask anything about your specific HR scenarios.",
  },
  {
    icon: Shield,
    title: "UAE Compliance Scenarios",
    description: "See gratuity, WPS, and visa tracking in action.",
  },
  {
    icon: Zap,
    title: "Task Automation Examples",
    description: "Watch payroll, reports, and letters generated instantly.",
  },
];

/**
 * AIDemoSection component - Dark themed demo CTA.
 * Matches the hero's dark aesthetic with purple accents.
 */
export function AIDemoSection() {
  return (
    <section className="bg-[#0a0a0f] py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="grid lg:grid-cols-2">
            {/* Left Column: Content */}
            <div className="p-8 lg:p-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {/* Badge */}
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-white/80">
                  <Bot className="h-4 w-4 text-[#a855f7]" />
                  Experience RadixHR AI
                </span>

                <h2 className="mb-4 text-2xl font-bold text-white lg:text-3xl">
                  See it in action.{" "}
                  <span className="bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
                    Ask it anything.
                  </span>
                </h2>

                <p className="mb-8 text-white/60">
                  Book a personalized demo and discover how RadixHR AI can
                  transform your HR operations.
                </p>

                {/* Benefits List */}
                <div className="space-y-4">
                  {DEMO_BENEFITS.map((benefit) => (
                    <div key={benefit.title} className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5">
                        <benefit.icon className="h-5 w-5 text-[#a855f7]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {benefit.title}
                        </h3>
                        <p className="text-sm text-white/50">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Form */}
            <div className="bg-white p-8 lg:p-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="mb-6 text-lg font-semibold text-zinc-900">
                  Book Your Demo
                </h3>
                <DemoBookingForm />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
