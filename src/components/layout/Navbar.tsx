"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { navigation, siteConfig } from "@/config/navigation";
import { MobileNav } from "./MobileNav";
import { FeaturesDropdown } from "./FeaturesDropdown";
import { IndustriesDropdown } from "./IndustryDropdown";

/**
 * Props for the Navbar component.
 * Allows customization of the navbar appearance for different page contexts.
 */
interface NavbarProps {
  /**
   * Visual variant of the navbar.
   * "light" for pages with light backgrounds, "dark" for dark hero sections.
   */
  variant?: "light" | "dark";
}

/**
 * Main navigation bar component.
 * Features:
 * - Sticky header with backdrop blur
 * - Animated on scroll (shrink effect)
 * - Mobile hamburger menu
 * - Framer Motion animations
 * - Dark variant for pages with dark hero sections
 */
export function Navbar({ variant = "light" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = variant === "dark";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? isDark
              ? "bg-[#0a0a0f]/90 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
              : "bg-white/70 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
            : isDark
              ? "bg-transparent"
              : "bg-white/50 backdrop-blur-md"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <motion.div whileHover={{ scale: 1.02 }}>
              <Image
                src={
                  isDark
                    ? "/images/radix-logo-white.svg"
                    : "/images/radix-logo.svg"
                }
                alt={siteConfig.name}
                width={162}
                height={44}
                className="h-8 w-auto"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            <FeaturesDropdown variant={variant} />
            <IndustriesDropdown variant={variant} />

            {navigation.main
              .filter((item) => item.label !== "Features")
              .map((item) =>
                item.description === "Coming soon" ? (
                  <span
                    key={item.href}
                    className={`flex items-center gap-1.5 text-sm font-medium cursor-not-allowed ${
                      isDark ? "text-white/40" : "text-zinc-400"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        isDark
                          ? "bg-white/10 text-white/50"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      Soon
                    </span>
                  </span>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm font-medium transition-colors ${
                      isDark
                        ? "text-white/70 hover:text-white"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            {/* Phone Number - Hidden on mobile */}
            <a
              href="tel:+971528621714"
              className={`hidden items-center gap-1.5 text-sm font-medium transition-colors md:flex ${
                isDark
                  ? "text-white/70 hover:text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <PhoneIcon className="h-4 w-4" />
              <span>+971 52 86 21714</span>
            </a>

            {/* Book Demo - Primary CTA (hidden on mobile, hero has CTA) */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden md:block"
            >
              <Link
                href={navigation.primaryCta.href}
                className="rounded-full bg-gradient-to-r from-[#703a95] to-[#532b6e] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:shadow-md hover:shadow-[#703a95]/20"
              >
                {navigation.primaryCta.label}
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden ${
                isDark
                  ? "text-white/70 hover:bg-white/10"
                  : "text-zinc-600 hover:bg-zinc-100"
              }`}
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}

function MenuIcon() {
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
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
