"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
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
import { featureDropdown, type FeatureItem } from "@/config/navigation";

const HOVER_DELAY = 100;
const LEAVE_DELAY = 150;

const iconMap = {
  Users,
  Calendar,
  CheckCircle,
  Wallet,
  Clock,
  BarChart3,
  Sparkles,
} as const;

/**
 * Props for the FeaturesDropdown component.
 * Allows customization of the dropdown appearance.
 */
interface FeaturesDropdownProps {
  /**
   * Visual variant of the dropdown trigger.
   * "light" for light backgrounds, "dark" for dark hero sections.
   */
  variant?: "light" | "dark";
}

/**
 * Modern minimal features dropdown.
 * Hover-triggered with clean animations.
 */
export function FeaturesDropdown({ variant = "light" }: FeaturesDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsOpen(true);
    }, HOVER_DELAY);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, LEAVE_DELAY);
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Trigger */}
      <button
        className={`flex items-center gap-1 text-sm font-medium transition-colors ${
          variant === "dark"
            ? "text-white/70 hover:text-white"
            : "text-zinc-600 hover:text-zinc-900"
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Features
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""} ${
            variant === "dark" ? "text-white/50" : "text-zinc-400"
          }`}
        />
      </button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-1/2 top-full z-50 mt-3 w-[720px] -translate-x-1/2 rounded-xl border border-zinc-200 bg-white p-6 shadow-lg shadow-zinc-900/5"
          >
            {/* Sections Grid */}
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
              {featureDropdown.sections.map((section) => (
                <div key={section.title}>
                  <h3 className="mb-2.5 px-2 text-[11px] font-semibold uppercase tracking-wide text-[#703a95]">
                    {section.title}
                  </h3>
                  <ul className="space-y-0.5">
                    {section.items.map((item) => (
                      <FeatureMenuItem key={item.href} item={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FeatureMenuItemProps {
  item: FeatureItem;
}

function FeatureMenuItem({ item }: FeatureMenuItemProps) {
  const Icon = iconMap[item.icon];

  return (
    <li>
      <Link
        href={item.href}
        className="group flex items-center gap-2.5 rounded-lg px-2 py-2 transition-all hover:bg-[#703a95]/5"
      >
        <Icon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#703a95]" />
        <span className="text-sm text-zinc-600 transition-colors group-hover:text-zinc-900">
          {item.label}
        </span>
      </Link>
    </li>
  );
}
