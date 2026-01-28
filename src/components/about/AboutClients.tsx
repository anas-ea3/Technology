"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Client logos data.
 */
const clients = [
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
 * About page clients section with grid layout.
 * Displays client logos in a visually distinct grid style.
 */
export function AboutClients() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdf4ff]/50 to-white py-20 lg:py-28">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[#703a95]/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-[#ec4899]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            Trusted Partners
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Companies That Trust Us
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            Join leading organizations across the UAE who have transformed their
            HR operations with RadixHR.
          </p>
        </motion.div>

        {/* Client Logos Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
              className="group relative"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#703a95]/30 hover:shadow-lg hover:shadow-[#703a95]/5">
                {/* Gradient accent on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#703a95]/0 to-[#ec4899]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-5" />

                {/* Logo */}
                <Image
                  src={client.src}
                  alt={client.name}
                  width={100}
                  height={50}
                  className="relative h-auto max-h-12 w-auto max-w-[100px] object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                />
              </div>

              {/* Client name tooltip */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full opacity-0 transition-all duration-200 group-hover:translate-y-2 group-hover:opacity-100">
                <span className="whitespace-nowrap rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg">
                  {client.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats or social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 border-t border-zinc-200 pt-12 sm:gap-16"
        >
          {[
            { value: "50+", label: "Active Clients" },
            { value: "10K+", label: "Employees Managed" },
            { value: "99.9%", label: "Uptime" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-zinc-900 sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
