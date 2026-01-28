"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "RadixHR has significantly streamlined our HR and payroll operations while ensuring full statutory compliance. The platform eliminated manual processes and Excel-based tracking, allowing us to generate payroll within seconds through automated data integration. Attendance, overtime, complex incentive calculations, and employee asset issuance are handled seamlessly, with accurate reports available in a single click. Overall, RadixHR has reduced payroll processing time, minimized manpower dependency, and delivered measurable improvements in efficiency and accuracy.",
    name: "Sufaija Mohamed Ali",
    role: "HR Manager",
    company: "Sun Packaging Systems (TPAC UAE)",
  },
  {
    id: 2,
    quote:
      "As a growing organization, we required an HR system that could scale with our operational needs without adding complexity. RadixHR provided us with a simple yet powerful platform that streamlined HR and payroll workflows across teams. Manual interventions were reduced significantly, reporting became faster and more reliable, and our HR team now saves several hours every week. The system’s ease of use and operational efficiency have made it a strong foundation for our continued growth.",
    name: "Musthafa",
    role: "Chief Operations Officer",
    company: "Al Ershad Group",
  },
  {
    id: 3,
    quote:
      "Managing attendance and workforce data across multiple branches was a persistent operational challenge for us. RadixHR solved this by delivering accurate, centralized attendance tracking and clear, actionable reports without operational overhead. The system improved data visibility, reduced errors, and simplified compliance-related reporting. With RadixHR, our team gained better control over workforce management while eliminating the day-to-day hassles of manual tracking.",
    name: "Sanu Devasia",
    role: "Chief Executing Officer",
    company: "Safe Max Fire & Safety",
  },
  {
    id: 5,
    quote:
      "RadixHR introduces AI Co-Workers that actively automate payroll, compliance, and workforce operations rather than functioning as static software. The platform reduces operational friction through intelligent workflows and real-time insights, while the responsive, leadership-level support ensures continuous optimization as requirements scale. RadixHR has become a strategic HR automation partner for our organization.",
    name: "Jasim",
    role: "Founder & CTO",
    company: "Data Nexus Labs",
  },
];

/**
 * Testimonial card component.
 */
function TestimonialCard({
  quote,
  name,
  role,
  company,
}: {
  quote: string;
  name: string;
  role: string;
  company: string;
}) {
  return (
    <div className="w-[600px] h-[350px] flex-shrink-0 rounded-2xl border border-zinc-200 bg-white p-8 mx-3">
      {/* Quote icon */}
      <div className="mb-4">
        <Quote className="h-6 w-6 text-[#703a95]/20" />
      </div>

      {/* Quote text */}
      <blockquote className="text-zinc-600 leading-normal mb-6">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#703a95] flex items-center justify-center text-white font-semibold text-sm">
          {name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div>
          <p className="font-semibold text-zinc-900 text-sm">{name}</p>
          <p className="text-xs text-zinc-500">
            {role} · {company}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Testimonials section with marquee carousel.
 */
export function Testimonials() {
  return (
    <section className="py-20 bg-[#faf8fc] overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 mb-12">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl lg:text-5xl">
            Loved by teams
            <br />
            across the UAE
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Hear from the teams who transformed their HR with RadixHR.
          </p>
        </div>
      </div>

      {/* Marquee Carousel */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#faf8fc] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#faf8fc] to-transparent z-10 pointer-events-none" />

        {/* First row - moves left */}
        <div className="flex animate-marquee mb-6">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard
              key={`row1-${testimonial.id}-${index}`}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              company={testimonial.company}
            />
          ))}
        </div>

        {/* Second row - moves right */}
        <div className="flex animate-marquee-reverse">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard
              key={`row2-${testimonial.id}-${index}`}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              company={testimonial.company}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
