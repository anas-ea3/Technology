"use client";

import { DemoBookingForm } from "./DemoBookingForm";

/**
 * Benefit item displayed in the demo section.
 * Contains a title and description for each demo highlight.
 */
interface DemoBenefit {
  title: string;
  description: string;
}

/**
 * Props for the FeatureDemoSection component.
 * Allows customization of the section title, subtitle, and benefits list.
 */
interface FeatureDemoSectionProps {
  /**
   * Main heading for the demo section.
   * Should describe what the user will see (e.g., "See Leave Management in Action").
   */
  title: string;

  /**
   * Subtitle text displayed below the title.
   * Provides additional context about the demo.
   */
  subtitle?: string;

  /**
   * List of benefits/highlights to display.
   * Each benefit has a title and description shown in numbered cards.
   */
  benefits: DemoBenefit[];
}

/**
 * Reusable demo form section for feature pages.
 * Displays a consistent call-to-action with benefits list and booking form.
 */
export function FeatureDemoSection({
  title,
  subtitle = "Book a personalized demo and discover how RadixHR can transform your workflow.",
  benefits,
}: FeatureDemoSectionProps) {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-[#703a95]/5 via-purple-50 to-fuchsia-50 py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 overflow-hidden">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* Left column: Benefits */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-zinc-900">{title}</h2>
              <p className="text-zinc-600">{subtitle}</p>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 transition-colors hover:bg-zinc-100/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#703a95] to-[#532b6e] text-lg font-bold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-zinc-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Demo Form */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:p-8">
            <h2 className="mb-6 text-lg font-semibold text-zinc-900">
              Request Your Demo
            </h2>
            <DemoBookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
