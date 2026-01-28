"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, Calendar, AlertCircle } from "lucide-react";
import { submitDemoForm } from "@/lib/hubspot";

/**
 * Employee count options for the demo booking form.
 */
const employeeOptions = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-200", label: "51-200 employees" },
  { value: "201-500", label: "201-500 employees" },
  { value: "500+", label: "500+ employees" },
];

/**
 * Country options for the demo booking form (GCC & India).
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
 * Demo booking form state interface.
 */
interface DemoFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  employees: string;
  message: string;
}

/**
 * Props for DemoBookingForm component.
 */
interface DemoBookingFormProps {
  showMessage?: boolean;
}

/**
 * Demo booking form component with validation and submission handling.
 * Captures lead information for demo requests.
 * @param showMessage - Whether to show the message field (for contact form)
 */
export function DemoBookingForm({ showMessage = false }: DemoBookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<DemoFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    employees: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const result = await submitDemoForm(formData, window.location.href);

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
    } else {
      setError(result.error || "Something went wrong. Please try again.");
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
          Demo Request Submitted!
        </h3>
        <p className="text-zinc-600">
          We&apos;ll contact you within 24 hours to schedule your demo.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* First Name & Last Name */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelClass}>
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            minLength={2}
            placeholder="John"
            value={formData.firstName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lastName" className={labelClass}>
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            minLength={2}
            placeholder="Doe"
            value={formData.lastName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Company Email */}
      <div>
        <label htmlFor="email" className={labelClass}>
          Company Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="john@company.com"
          value={formData.email}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone <span className="text-red-500">*</span>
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

      {/* Country & Number of Employees */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
        <div>
          <label htmlFor="employees" className={labelClass}>
            Number of Employees <span className="text-red-500">*</span>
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
      </div>

      {/* Message - Only shown for contact form */}
      {showMessage && (
        <div>
          <label htmlFor="message" className={labelClass}>
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required={showMessage}
            minLength={10}
            rows={4}
            placeholder="How can we help you?"
            value={formData.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />
        </div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          {error}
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
            Submitting...
          </span>
        ) : (
          <span className="relative flex items-center justify-center gap-2">
            <Calendar className="h-5 w-5" />
            Book My Demo
          </span>
        )}
      </motion.button>
    </form>
  );
}
