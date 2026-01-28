"use client";

import Image from "next/image";

/**
 * Industry data with images.
 */
const industries = [
  {
    id: "healthcare",
    name: "Healthcare",
    image: "/images/stock/industries/healthcare.jpg",
  },
  {
    id: "retail",
    name: "Retail",
    image: "/images/stock/industries/retail.jpg",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    image: "/images/stock/industries/real-estate.jpg",
  },
  {
    id: "construction",
    name: "Construction",
    image: "/images/stock/industries/construction.jpg",
  },
];

/**
 * Industries section with image cards.
 */
export function Industries() {
  return (
    <section className="py-20 bg-[#faf8fc]">
      <div className="mx-auto max-w-5xl px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl lg:text-5xl">
            Built for your industry,
            <br />
            designed for your team
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            From construction sites to corporate offices, RadixHR adapts to how your team works.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {industries.map((industry) => (
            <a
              key={industry.id}
              href={`#${industry.id}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              {/* Image */}
              <Image
                src={industry.image}
                alt={industry.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />

              {/* Industry Name */}
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="text-lg font-semibold text-white md:text-xl">
                  {industry.name}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
