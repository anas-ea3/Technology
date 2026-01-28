"use client";

/**
 * AI Conversations section with interactive showcase.
 * Redesigned with dark theme and two-column layout for better engagement.
 */

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Zap,
  MessageCircle,
  Shield,
  FileText,
  Download,
  Eye,
  Send,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

/**
 * Generates particles for the background animation.
 * Creates subtle floating effect in the dark section.
 */
function generateParticles(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * 5,
  }));
}

/**
 * Conversation scenario data structure.
 * Defines the content and appearance of each conversation type.
 */
interface ConversationScenario {
  id: string;
  label: string;
  icon: typeof Zap;
  gradient: string;
  bgColor: string;
  description: string;
  userMessage: string;
  aiResponse: {
    intro: string;
    details: { label: string; value: string; highlight?: boolean }[];
    actions?: { label: string; icon: typeof FileText }[];
    note?: string;
  };
}

/**
 * Sample conversations demonstrating RadixHR AI capabilities.
 * Shows task execution, information queries, and compliance scenarios.
 */
const SCENARIOS: ConversationScenario[] = [
  {
    id: "execute",
    label: "Execute Tasks",
    icon: Zap,
    gradient: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-500/10",
    description: "Run payroll, generate reports, draft letters",
    userMessage: "Generate the December payroll report for the Dubai office",
    aiResponse: {
      intro: "Done! Here's the December 2024 payroll report for Dubai:",
      details: [
        { label: "Total employees", value: "45" },
        { label: "Gross salary", value: "AED 485,000" },
        { label: "Net disbursement", value: "AED 412,350", highlight: true },
        { label: "Total deductions", value: "AED 72,650" },
      ],
      actions: [
        { label: "Download PDF", icon: Download },
        { label: "View Details", icon: Eye },
        { label: "Send to Finance", icon: Send },
      ],
    },
  },
  {
    id: "inform",
    label: "Get Answers",
    icon: MessageCircle,
    gradient: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-500/10",
    description: "Check balances, find info, policy questions",
    userMessage: "How many annual leave days does Ahmed Hassan have?",
    aiResponse: {
      intro: "Here's Ahmed Hassan's leave balance:",
      details: [
        { label: "Total entitlement", value: "30 days" },
        { label: "Days used", value: "18 days" },
        { label: "Remaining", value: "12 days", highlight: true },
        { label: "Carry forward", value: "5 days (expires Mar 31)" },
      ],
      note: "His last leave was Dec 20-24 (5 days).",
    },
  },
  {
    id: "comply",
    label: "Stay Compliant",
    icon: Shield,
    gradient: "from-violet-500 to-purple-600",
    bgColor: "bg-violet-500/10",
    description: "Gratuity, WPS, visa tracking, labor law",
    userMessage: "Calculate end of service gratuity for Sara Ali",
    aiResponse: {
      intro: "End of service calculation for Sara Ali:",
      details: [
        { label: "Start date", value: "March 15, 2019" },
        { label: "Service period", value: "5 years, 10 months" },
        { label: "Basic salary", value: "AED 15,000/month" },
        { label: "Total gratuity", value: "AED 65,000", highlight: true },
      ],
      note: "Calculated per UAE Labor Law Article 132 (21 days/year for first 5 years, 30 days/year thereafter).",
    },
  },
];

/**
 * AIConversations component - Interactive conversation showcase.
 * Features a dark themed two-column layout with scenario selection.
 */
export function AIConversations() {
  const [activeScenario, setActiveScenario] = useState(SCENARIOS[0].id);
  const [isMounted, setIsMounted] = useState(false);
  const particles = useMemo(() => generateParticles(25), []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const currentScenario = SCENARIOS.find((s) => s.id === activeScenario)!;

  return (
    <section className="relative overflow-hidden bg-[#0a0a0f] py-16 lg:py-24">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(112, 58, 149, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(112, 58, 149, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 50%, rgba(112, 58, 149, 0.12) 0%, transparent 50%)",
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
                y: [0, -80, 0],
                opacity: [0.2, 0.6, 0.2],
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

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See it{" "}
            <span className="bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
              in action
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-white/60">
            Watch how RadixHR AI handles real HR requests instantly.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Left Column: Scenario Cards */}
          <div className="lg:col-span-2 space-y-3">
            {SCENARIOS.map((scenario) => (
              <motion.button
                key={scenario.id}
                onClick={() => setActiveScenario(scenario.id)}
                className={`group w-full rounded-xl border p-4 text-left transition-all ${
                  activeScenario === scenario.id
                    ? "border-[#703a95]/50 bg-[#703a95]/10"
                    : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${scenario.gradient}`}
                  >
                    <scenario.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-white">
                        {scenario.label}
                      </h3>
                      {activeScenario === scenario.id && (
                        <ArrowRight className="h-4 w-4 text-[#a855f7]" />
                      )}
                    </div>
                    <p className="mt-1 text-sm text-white/50 truncate">
                      {scenario.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right Column: Chat Preview */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              {/* Chat Header */}
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#a855f7]">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white">RadixHR AI</div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Ready to help
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="p-5 min-h-[340px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScenario}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="max-w-[90%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#703a95] to-[#5c2f7a] px-4 py-3 text-sm text-white shadow-lg">
                        {currentScenario.userMessage}
                      </div>
                    </div>

                    {/* AI Response */}
                    <div className="flex gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#a855f7]">
                        <Bot className="h-3.5 w-3.5 text-white" />
                      </div>
                      <div className="max-w-[90%] space-y-3">
                        {/* Intro text */}
                        <div className="rounded-2xl rounded-tl-sm bg-white/10 px-4 py-3 text-sm text-white/90">
                          {currentScenario.aiResponse.intro}
                        </div>

                        {/* Details Card */}
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <div className="space-y-2.5">
                            {currentScenario.aiResponse.details.map((detail) => (
                              <div
                                key={detail.label}
                                className="flex items-center justify-between gap-3 text-sm"
                              >
                                <span className="text-white/50">{detail.label}</span>
                                <span
                                  className={`font-medium ${
                                    detail.highlight
                                      ? "text-emerald-400"
                                      : "text-white"
                                  }`}
                                >
                                  {detail.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        {currentScenario.aiResponse.actions && (
                          <div className="flex flex-wrap gap-2">
                            {currentScenario.aiResponse.actions.map((action) => (
                              <button
                                key={action.label}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10"
                              >
                                <action.icon className="h-3.5 w-3.5" />
                                {action.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Note */}
                        {currentScenario.aiResponse.note && (
                          <div className="flex items-start gap-2 rounded-lg bg-white/5 px-3 py-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <p className="text-xs text-white/60">
                              {currentScenario.aiResponse.note}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
