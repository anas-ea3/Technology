"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { LocationCard, type LocationData } from "./LocationCard";
import { DemoBookingForm } from "@/components/demo/DemoBookingForm";

/**
 * LinkedIn SVG icon component.
 */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/**
 * Twitter/X SVG icon component.
 */
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/**
 * Instagram SVG icon component.
 */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

/**
 * Office locations data.
 */
const locations: LocationData[] = [
  {
    name: "Dubai",
    badge: "Headquarters",
    companyName: "Pulse Star Technical Solutions L.L.C",
    address: "Tanvi Business Center Port Saeed",
    cityCountry: "Dubai, United Arab Emirates",
    phones: ["+971 52 86 21714"],
    flag: "\u{1F1E6}\u{1F1EA}",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.5!2d55.333194!3d25.257612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE1JzI3LjQiTiA1NcKwMjAnMDAuMCJF!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=25.257612,55.333194",
  },
  {
    name: "India",
    badge: "Development Center",
    address: "Thuthiyoor Road, CSEZ P.O, Kakkanad",
    cityCountry: "Ernakulam - 682037, Kerala, India",
    phones: ["+91 7034 707071", "+91 7034 707072"],
    flag: "\u{1F1EE}\u{1F1F3}",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929!2d76.335325!3d10.000862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDAwJzAzLjEiTiA3NsKwMjAnMDcuMiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=10.000862,76.335325",
  },
];

/**
 * Facebook SVG icon component.
 */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

/**
 * Social media links configuration.
 */
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/radix-hr",
    icon: LinkedInIcon,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/radix_hr",
    icon: TwitterIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/radix_hr/",
    icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/radixhrapp",
    icon: FacebookIcon,
  },
];

/**
 * Main contact section component.
 * Displays office locations, contact information, and a contact form.
 */
export function ContactSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <div className="relative mb-12 lg:mb-16">
          {/* Gradient background behind title */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-64 w-[600px] rounded-full bg-gradient-to-r from-[#703a95]/20 via-[#ec4899]/15 to-[#8b5cf6]/20 blur-2xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative text-center"
          >
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-zinc-600">
              Get in touch with our team. We&apos;re here to help with any questions
              about RadixHR.
            </p>
          </motion.div>
        </div>

        {/* Main content grid */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* Left column: Locations + Contact Info */}
          <div className="space-y-8">
            {/* Location Cards */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-zinc-900">
                Our Offices
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {locations.map((location, idx) => (
                  <LocationCard
                    key={location.name}
                    location={location}
                    delay={idx * 0.1}
                  />
                ))}
              </div>
            </div>

            {/* Email & Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6"
            >
              {/* Email */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                  Email Us
                </h3>
                <a
                  href="mailto:hello@radixhr.com"
                  className="flex items-center gap-2 text-lg font-medium text-zinc-900 transition-colors hover:text-[#703a95]"
                >
                  <Mail className="h-5 w-5 text-[#703a95]" />
                  hello@radixhr.com
                </a>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-600 shadow-sm transition-all hover:bg-[#703a95] hover:text-white hover:shadow-md"
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:p-8"
          >
            <h2 className="mb-6 text-lg font-semibold text-zinc-900">
              Send us a message
            </h2>
            <DemoBookingForm showMessage={true} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
