"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

import { NewsletterForm } from "./NewsletterForm";

/**
 * Newsletter subscription section with CTA copy and form.
 */
export function NewsletterSection() {
  return (
    <section className="bg-gradient-to-r from-[#703a95]/5 to-[#532b6e]/5 py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Icon */}
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#703a95] to-[#532b6e] shadow-lg shadow-[#703a95]/25">
            <Mail className="h-7 w-7 text-white" />
          </div>

          {/* Heading */}
          <h2 className="mb-3 text-2xl font-bold text-zinc-900 md:text-3xl">
            Stay in the loop
          </h2>

          {/* Description */}
          <p className="mx-auto mb-8 max-w-md text-zinc-600">
            Get the latest HR insights, best practices, and product updates
            delivered to your inbox. No spam, just valuable content.
          </p>

          {/* Form */}
          <NewsletterForm />

          {/* Privacy note */}
          <p className="mt-4 text-xs text-zinc-500">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
