"use client";

import { Check } from "lucide-react";
import { DemoBookingForm } from "@/components/demo";

const benefits = [
  "Free 30-minute demo",
  "No commitment required",
  "Personalized walkthrough",
];

/**
 * CTA section with demo form.
 */
export function CTASection() {
  return (
    <section id="book-demo" className="py-20 bg-[#703a95]">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Ready to transform
              <br />
              your HR?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Schedule a personalized demo and see how RadixHR can streamline your operations.
            </p>

            {/* Benefits */}
            <div className="mt-8 space-y-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-white">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-2xl bg-white p-6 md:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-zinc-900">
                Book a free demo
              </h3>
              <p className="text-sm text-zinc-500 mt-1">
                Fill out the form and we&apos;ll be in touch within 24 hours.
              </p>
            </div>
            <DemoBookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
