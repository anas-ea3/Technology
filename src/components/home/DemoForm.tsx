"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, ArrowRight, Sparkles } from "lucide-react";

interface DemoFormProps {
  variant?: "light" | "dark";
}

const teamSizeOptions = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-200", label: "51-200 employees" },
  { value: "201-500", label: "201-500 employees" },
  { value: "500+", label: "500+ employees" },
];

/**
 * Premium demo booking form component.
 * Can be used inline or in modals.
 */
export function DemoForm({ variant = "light" }: DemoFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    teamSize: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const inputClass =
    variant === "light"
      ? "w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-3.5 text-zinc-900 placeholder-zinc-400 transition-all focus:border-[#703a95] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#703a95]/10"
      : "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-white placeholder-white/60 backdrop-blur-sm transition-all focus:border-white focus:outline-none focus:ring-4 focus:ring-white/20";

  const labelClass =
    variant === "light"
      ? "mb-2 block text-sm font-medium text-zinc-700"
      : "mb-2 block text-sm font-medium text-white/80";

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/25"
        >
          <CheckCircle className="h-10 w-10 text-white" />
        </motion.div>
        <h3
          className={`mb-2 text-2xl font-bold ${variant === "light" ? "text-zinc-900" : "text-white"}`}
        >
          Thank you!
        </h3>
        <p
          className={`${variant === "light" ? "text-zinc-600" : "text-white/80"}`}
        >
          We&apos;ll be in touch within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Work Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="you@company.com"
          value={formData.email}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Company Name
        </label>
        <input
          type="text"
          id="company"
          name="company"
          required
          placeholder="Your company"
          value={formData.company}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="teamSize" className={labelClass}>
          Team Size
        </label>
        <select
          id="teamSize"
          name="teamSize"
          required
          value={formData.teamSize}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Select team size</option>
          {teamSizeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`group relative w-full overflow-hidden rounded-xl px-6 py-4 font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-70 ${
          variant === "light"
            ? "bg-gradient-to-r from-[#703a95] to-[#532b6e] text-white shadow-lg shadow-[#703a95]/25 hover:shadow-xl hover:shadow-[#703a95]/30"
            : "bg-white text-[#703a95] shadow-lg hover:bg-purple-50"
        }`}
      >
        {/* Shine effect */}
        {variant === "light" && (
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />
        )}

        {isSubmitting ? (
          <span className="relative flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </span>
        ) : (
          <span className="relative flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5" />
            Book My Demo
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </motion.button>
    </form>
  );
}
