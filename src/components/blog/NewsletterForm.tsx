"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, Send } from "lucide-react";
import { submitNewsletterForm } from "@/lib/hubspot";

/**
 * Newsletter subscription form with email validation and submission handling.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    const result = await submitNewsletterForm({ email }, window.location.href);

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
    } else {
      setError(result.error || "Something went wrong. Please try again.");
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center justify-center gap-3 rounded-xl bg-green-50 px-6 py-4"
      >
        <CheckCircle className="h-5 w-5 text-green-500" />
        <span className="font-medium text-green-700">
          Thanks for subscribing!
        </span>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-zinc-900 placeholder-zinc-400 transition-all focus:border-[#703a95] focus:outline-none focus:ring-4 focus:ring-[#703a95]/10"
        />
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#703a95] to-[#532b6e] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#703a95]/25 transition-all hover:shadow-xl hover:shadow-[#703a95]/30 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {/* Shine effect */}
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />

          {isSubmitting ? (
            <span className="relative flex items-center justify-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="hidden sm:inline">Subscribing...</span>
            </span>
          ) : (
            <span className="relative flex items-center justify-center gap-2">
              <Send className="h-5 w-5" />
              <span className="hidden sm:inline">Subscribe</span>
            </span>
          )}
        </motion.button>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-500"
        >
          {error}
        </motion.p>
      )}
    </form>
  );
}
