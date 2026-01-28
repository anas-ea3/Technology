"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Bot, Send } from "lucide-react";

/**
 * Custom hook for typewriter effect that cycles through prompts.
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

const HR_AGENT_PROMPTS = [
  "Create an employee profile from this CV",
  "Which documents are expiring this month?",
  "Generate the December payroll report",
  "Who hasn't taken leave in 6 months?",
  "Draft an offer letter for the new hire",
  "Show me overtime costs by department",
];

/**
 * HR Agent showcase - Full width with grid background and particles.
 */
export function AIShowcase() {
  const displayText = useTypewriter(HR_AGENT_PROMPTS, 55, 35, 2500);
  const [isMounted, setIsMounted] = useState(false);
  const particles = useMemo(() => generateParticles(40), []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-[#0a0a0f]" style={{ height: 500 }}>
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
          background: "radial-gradient(circle at 50% 50%, rgba(112, 58, 149, 0.15) 0%, transparent 60%)",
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
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        {/* Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80">
            <Bot className="h-4 w-4 text-[#703a95]" />
            RadixHR AI
          </span>
        </div>

        {/* Title */}
        <h2 className="mb-3 text-center text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Your AI assistant for everything
        </h2>

        {/* Subtitle */}
        <p className="mb-10 max-w-xl text-center text-lg text-white/50">
          Ask anything. Get it done instantly.
        </p>

        {/* Input Field */}
        <div className="w-full max-w-2xl">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
            <div className="flex-1 min-h-[28px]">
              <span className="text-base text-white/80">{displayText}</span>
              <span className="inline-block w-0.5 h-5 bg-[#703a95] ml-1 align-middle animate-pulse" />
            </div>
            <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#703a95] text-white">
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
