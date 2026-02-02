"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, Send, AlertCircle } from "lucide-react";
import { submitDemoForm } from "@/lib/hubspot";

/**
 * Employee count options for the contact form.
 */
const employeeOptions = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-200", label: "51-200 employees" },
  { value: "201-500", label: "201-500 employees" },
  { value: "500+", label: "500+ employees" },
];

/**
 * Country options for the contact form (GCC & India).
 */
const countryOptions = [
  { value: "uae", label: "United Arab Emirates" },
  { value: "saudi", label: "Saudi Arabia" },
  { value: "qatar", label: "Qatar" },
  { value: "kuwait", label: "Kuwait" },
  { value: "bahrain", label: "Bahrain" },
  { value: "oman", label: "Oman" },
  { value: "india", label: "India" },
];

/**
 * Contact form state interface.
 */
interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  employees: string;
  country: string;
  message: string;
}

/**
 * Contact form component with validation and submission handling.
 */
export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    employees: "",
    country: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Split full name into first and last name for HubSpot
    const nameParts = formData.name.trim().split(/\s+/);
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || firstName;

    const result = await submitDemoForm(
      {
        firstName,
        lastName,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        employees: formData.employees,
        message: formData.message,
      },
      typeof window !== "undefined" ? window.location.href : ""
    );

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
    } else {
      setError(result.error || "Failed to submit form. Please try again.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const inputClass =
    "w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-3.5 text-zinc-900 placeholder-zinc-400 transition-all focus:border-[#703a95] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#703a95]/10";

  const labelClass = "mb-2 block text-sm font-medium text-zinc-700";

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/25"
        >
          <CheckCircle className="h-10 w-10 text-white" />
        </motion.div>
        <h3 className="mb-2 text-2xl font-bold text-zinc-900">
          Message Sent!
        </h3>
        <p className="text-zinc-600">
          We&apos;ll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClass}>
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={2}
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* Company Name */}
      <div>
        <label htmlFor="company" className={labelClass}>
          Company Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="company"
          name="company"
          required
          minLength={2}
          placeholder="Your company"
          value={formData.company}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass}>
          Work Email <span className="text-red-500">*</span>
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

      {/* Phone Number */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          pattern="^\+?[0-9\s\-()]{8,20}$"
          title="Please enter a valid phone number with country code (e.g., +971 50 123 4567)"
          placeholder="+971 50 123 4567"
          value={formData.phone}
          onChange={handleChange}
          className={inputClass}
        />
        <p className="mt-1 text-xs text-zinc-500">Include country code (e.g., +971 for UAE)</p>
      </div>

      {/* Two-column row for Employees and Country */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Number of Employees */}
        <div>
          <label htmlFor="employees" className={labelClass}>
            Team Size <span className="text-red-500">*</span>
          </label>
          <select
            id="employees"
            name="employees"
            required
            value={formData.employees}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select team size</option>
            {employeeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Country */}
        <div>
          <label htmlFor="country" className={labelClass}>
            Country <span className="text-red-500">*</span>
          </label>
          <select
            id="country"
            name="country"
            required
            value={formData.country}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select country</option>
            {countryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="How can we help you?"
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#703a95] to-[#532b6e] px-6 py-4 font-semibold text-white shadow-lg shadow-[#703a95]/25 transition-all hover:shadow-xl hover:shadow-[#703a95]/30 disabled:cursor-not-allowed disabled:opacity-70"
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
            Sending...
          </span>
        ) : (
          <span className="relative flex items-center justify-center gap-2">
            <Send className="h-5 w-5" />
            Send Message
          </span>
        )}
      </motion.button>
    </form>
  );
}
