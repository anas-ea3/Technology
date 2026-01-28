"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Calendar,
  CheckCircle,
  Wallet,
  Clock,
  BarChart3,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { navigation, siteConfig, featureDropdown, type FeatureItem } from "@/config/navigation";

const iconMap = {
  Users,
  Calendar,
  CheckCircle,
  Wallet,
  Clock,
  BarChart3,
  Sparkles,
} as const;

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Mobile navigation drawer.
 * Slides in from the right with backdrop overlay.
 */
export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-[280px] bg-white shadow-xl md:hidden"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex h-16 items-center justify-between border-b border-zinc-100 px-6">
                <Image
                  src="/images/radix-logo.svg"
                  alt={siteConfig.name}
                  width={120}
                  height={34}
                  className="h-7 w-auto"
                />
                <button
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100"
                  aria-label="Close menu"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <nav className="flex flex-col gap-1">
                  {/* Features Accordion */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0 }}
                  >
                    <button
                      onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                      className="flex h-12 w-full items-center justify-between rounded-lg px-4 text-base font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
                    >
                      Features
                      <ChevronDown
                        className={`h-5 w-5 text-zinc-400 transition-transform duration-200 ${isFeaturesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {isFeaturesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 py-2 pl-4">
                            {featureDropdown.sections.map((section) => (
                              <div key={section.title} className="mb-3">
                                <span className="block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#703a95]">
                                  {section.title}
                                </span>
                                {section.items.map((item) => (
                                  <MobileFeatureItem
                                    key={item.href}
                                    item={item}
                                    onClose={onClose}
                                  />
                                ))}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Other Nav Items */}
                  {navigation.main
                    .filter((item) => item.label !== "Features")
                    .map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index + 1) * 0.1 }}
                      >
                        {item.description === "Coming soon" ? (
                          <span className="flex h-12 items-center justify-between rounded-lg px-4 text-base font-medium text-zinc-400 cursor-not-allowed">
                            {item.label}
                            <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                              Soon
                            </span>
                          </span>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className="flex h-12 items-center rounded-lg px-4 text-base font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
                          >
                            {item.label}
                          </Link>
                        )}
                      </motion.div>
                    ))}

                  {/* Login Link */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navigation.main.length * 0.1 }}
                  >
                    <Link
                      href={navigation.secondaryCta.href}
                      target={
                        navigation.secondaryCta.external ? "_blank" : undefined
                      }
                      rel={
                        navigation.secondaryCta.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={onClose}
                      className="flex h-12 items-center rounded-lg px-4 text-base font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
                    >
                      {navigation.secondaryCta.label}
                    </Link>
                  </motion.div>
                </nav>
              </div>

              {/* Footer CTA */}
              <div className="border-t border-zinc-100 p-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    href={navigation.primaryCta.href}
                    onClick={onClose}
                    className="flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#703a95] to-[#532b6e] text-base font-medium text-white shadow-md shadow-[#703a95]/20 transition-all hover:shadow-lg hover:shadow-[#703a95]/30"
                  >
                    {navigation.primaryCta.label}
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

interface MobileFeatureItemProps {
  item: FeatureItem;
  onClose: () => void;
}

function MobileFeatureItem({ item, onClose }: MobileFeatureItemProps) {
  const Icon = iconMap[item.icon];

  return (
    <Link
      href={item.href}
      onClick={onClose}
      className="group flex items-center gap-3 rounded-lg px-4 py-2.5 transition-all hover:bg-[#703a95]/5"
    >
      <Icon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#703a95]" />
      <span className="text-sm text-zinc-600 transition-colors group-hover:text-zinc-900">{item.label}</span>
    </Link>
  );
}
