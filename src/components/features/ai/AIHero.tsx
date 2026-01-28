"use client";

/**
 * Hero section for the RadixHR AI feature page.
 * Dark immersive design with animated chat interface and floating particles.
 */

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Bot, Send, Sparkles } from "lucide-react";

/**
 * Custom hook for typewriter effect that cycles through prompts.
 * Creates an engaging typing animation for the chat input field.
 */
function useTypewriter(
  prompts: string[],
  typingSpeed = 50,
  deletingSpeed = 30,
  pauseDuration = 2500
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPrompt = prompts[currentIndex];

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentPrompt.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentPrompt.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % prompts.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [
    displayText,
    isDeleting,
    currentPrompt,
    prompts.length,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return displayText;
}

/**
 * Generates particles for the background animation.
 * Creates an array of particle objects with random positions and animation properties.
 */
function generateParticles(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 3,
  }));
}

/**
 * Sample HR queries that cycle through the typewriter effect.
 * Demonstrates the range of capabilities RadixHR AI offers.
 */
const HR_AGENT_PROMPTS = [
  "How much gratuity is Omar entitled to?",
  "Generate the January payroll report",
  "Who's on leave next week?",
  "What's our remote work policy?",
  "Calculate end of service for Sara",
  "Show me overtime by department",
  "Draft an offer letter for the new hire",
  "Which visas expire this month?",
];

/**
 * Quick action pill buttons for the hero section.
 * Provides fast access to common AI capabilities.
 */
const QUICK_ACTIONS = [
  "Check leave balance",
  "Run payroll",
  "UAE labor law",
  "Generate report",
];

/**
 * AIHero component - Immersive dark hero section.
 * Features a chat interface mockup with typewriter animation and floating particles.
 */
export function AIHero() {
  const displayText = useTypewriter(HR_AGENT_PROMPTS, 55, 35, 2500);
  const [isMounted, setIsMounted] = useState(false);
  const particles = useMemo(() => generateParticles(50), []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0f] pt-24 pb-16 lg:pt-32 lg:pb-24">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(112, 58, 149, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(112, 58, 149, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(112, 58, 149, 0.2) 0%, transparent 50%)",
        }}
      />

      {/* Moving Particles */}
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
                boxShadow: `0 0 ${particle.size * 3}px #a855f7, 0 0 ${particle.size * 6}px rgba(168, 85, 247, 0.5)`,
              }}
              animate={{
                y: [0, -150, 0],
                opacity: [0.4, 0.9, 0.4],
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

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Badge */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-[#a855f7]" />
              RadixHR AI • Available 24/7
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Meet your AI-powered{" "}
            <span className="bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
              HR assistant
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60">
            &quot;I can help you with anything HR. Just ask.&quot;
          </p>

          {/* Chat Interface Mockup */}
          <div className="mx-auto max-w-2xl">
            {/* Chat Container */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              {/* Sample Conversation */}
              <div className="mb-6 space-y-4">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[#703a95] px-4 py-3 text-left text-sm text-white">
                    How many sick days does Ahmed have left?
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#a855f7]">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="max-w-[80%] rounded-2xl rounded-tl-md bg-white/10 px-4 py-3 text-left text-sm text-white/90">
                    <p className="mb-2">
                      Ahmed Hassan has <strong>5 sick days</strong> remaining
                      out of 15 for this year.
                    </p>
                    <p className="text-white/60">
                      He used 10 days, last taken on December 15, 2024.
                    </p>
                  </div>
                </div>
              </div>

              {/* Input Field */}
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex-1 min-h-[24px]">
                  <span className="text-sm text-white/70">{displayText}</span>
                  <span className="inline-block w-0.5 h-4 bg-[#a855f7] ml-0.5 align-middle animate-pulse" />
                </div>
                <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#703a95] text-white transition-colors hover:bg-[#5c2f7a]">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quick Action Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {QUICK_ACTIONS.map((action) => (
                <span
                  key={action}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white/80 cursor-pointer"
                >
                  {action}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
