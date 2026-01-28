"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  { name: "Juma Al Majid", src: "/images/clients/jumaalmajid.svg" },
  { name: "Barjeel", src: "/images/clients/barjeel.svg" },
  { name: "Falcon Pack", src: "/images/clients/falconpack.svg" },
  { name: "UIPS", src: "/images/clients/uips.svg" },
  { name: "Ivory Grand", src: "/images/clients/ivorygrand.svg" },
  { name: "Al Wasl", src: "/images/clients/alwasl.svg" },
  { name: "Al Ershad", src: "/images/clients/al-ersahd.svg" },
  { name: "Safemax", src: "/images/clients/safemax.svg" },
];

/**
 * Logo cloud with client logos and smooth marquee animation.
 */
export function LogoCloud() {
  return (
    <section className="relative overflow-hidden border-y border-zinc-100 bg-white py-12">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-8 text-center text-sm text-zinc-400">
          Trusted by leading companies across the UAE
        </p>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Gradient Masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-40 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-40 bg-gradient-to-l from-white to-transparent" />

        {/* Scrolling Logos */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                duration: 30,
                ease: "linear",
              },
            }}
            className="flex shrink-0 items-center gap-16"
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex h-12 w-32 shrink-0 items-center justify-center grayscale opacity-60 transition-all hover:grayscale-0 hover:opacity-100"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={40}
                  className="h-auto max-h-10 w-auto max-w-[120px] object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
