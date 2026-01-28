"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

/**
 * Office location data.
 */
interface OfficeLocation {
  name: string;
  badge: string;
  companyName?: string;
  address: string;
  cityCountry: string;
  phones: string[];
  flag: string;
}

/**
 * Office locations data.
 */
const locations: OfficeLocation[] = [
  {
    name: "Dubai",
    badge: "Headquarters",
    companyName: "Pulse Star Technical Solutions L.L.C",
    address: "Tanvi Business Center Port Saeed",
    cityCountry: "Dubai, United Arab Emirates",
    phones: ["+971 52 86 21714"],
    flag: "\u{1F1E6}\u{1F1EA}",
  },
  {
    name: "India",
    badge: "Development Center",
    address: "Thuthiyoor Road, CSEZ P.O, Kakkanad",
    cityCountry: "Ernakulam - 682037, Kerala, India",
    phones: ["+91 7034 707071", "+91 7034 707072"],
    flag: "\u{1F1EE}\u{1F1F3}",
  },
];

/**
 * About page contact section displaying office locations and contact info.
 * Features enhanced visual design with gradients and hover effects.
 */
export function AboutContact() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/2 -translate-y-1/4 rounded-full bg-gradient-to-l from-[#703a95]/5 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/2 translate-y-1/4 rounded-full bg-gradient-to-r from-[#ec4899]/5 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            Get in Touch
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Let&apos;s Start a Conversation
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            Have questions about RadixHR? Our team is ready to help you
            transform your HR operations.
          </p>
        </motion.div>

        {/* Office Locations Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              {/* Gradient accent on hover */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-[#703a95]/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative">
                {/* Header with flag and badge */}
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{location.flag}</span>
                    <div>
                      <h3 className="text-xl font-bold text-zinc-900">
                        {location.name}
                      </h3>
                      {location.companyName && (
                        <p className="text-sm text-zinc-500">
                          {location.companyName}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="rounded-full bg-gradient-to-r from-[#703a95] to-[#ec4899] px-3 py-1 text-xs font-medium text-white">
                    {location.badge}
                  </span>
                </div>

                {/* Address */}
                <div className="mb-4 flex items-start gap-3 rounded-xl bg-zinc-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#703a95]/10">
                    <MapPin className="h-5 w-5 text-[#703a95]" />
                  </div>
                  <div className="text-sm text-zinc-600">
                    <p className="font-medium text-zinc-900">
                      {location.address}
                    </p>
                    <p>{location.cityCountry}</p>
                  </div>
                </div>

                {/* Phone numbers */}
                <div className="space-y-2">
                  {location.phones.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-3 rounded-lg p-2 text-sm text-zinc-600 transition-colors hover:bg-[#703a95]/5 hover:text-[#703a95]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#703a95]" />
                      <span className="font-medium">{phone}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Email & CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 lg:p-10"
        >
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h3 className="mb-2 text-xl font-bold text-white">
                Ready to transform your HR?
              </h3>
              <p className="text-zinc-400">
                Email us at{" "}
                <a
                  href="mailto:info@radixhr.com"
                  className="font-medium text-[#ec4899] transition-colors hover:text-[#f472b6]"
                >
                  info@radixhr.com
                </a>{" "}
                or visit our contact page.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:info@radixhr.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
              <Link
                href="/book-demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#703a95] to-[#ec4899] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
