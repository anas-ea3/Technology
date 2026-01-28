"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, ExternalLink } from "lucide-react";

/**
 * Office location data structure.
 */
export interface LocationData {
  /** Display name for the office */
  name: string;
  /** Badge label (e.g., "Headquarters", "Development Center") */
  badge: string;
  /** Company name for legal entity */
  companyName?: string;
  /** Full street address */
  address: string;
  /** City and country */
  cityCountry: string;
  /** Phone numbers (can be multiple) */
  phones: string[];
  /** Google Maps embed URL */
  mapEmbedUrl: string;
  /** Google Maps directions URL */
  directionsUrl: string;
  /** Country flag emoji */
  flag: string;
}

interface LocationCardProps {
  /** Location data to display */
  location: LocationData;
  /** Animation delay for staggered entrance */
  delay?: number;
}

/**
 * Card component displaying office location with embedded Google Map.
 * Shows address, phone numbers, and a link to get directions.
 */
export function LocationCard({ location, delay = 0 }: LocationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      {/* Map embed */}
      <div className="relative h-48 w-full overflow-hidden bg-zinc-100">
        <iframe
          src={location.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`${location.name} office location`}
          className="absolute inset-0"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header with flag and badge */}
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{location.flag}</span>
            <h3 className="text-lg font-semibold text-zinc-900">
              {location.name}
            </h3>
          </div>
          <span className="rounded-full bg-[#703a95]/10 px-3 py-1 text-xs font-medium text-[#703a95]">
            {location.badge}
          </span>
        </div>

        {/* Company name if present */}
        {location.companyName && (
          <p className="mb-3 text-sm font-medium text-zinc-700">
            {location.companyName}
          </p>
        )}

        {/* Address */}
        <div className="mb-4 flex items-start gap-2 text-sm text-zinc-600">
          <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#703a95]" />
          <div>
            <p>{location.address}</p>
            <p>{location.cityCountry}</p>
          </div>
        </div>

        {/* Phone numbers */}
        <div className="mb-6 space-y-2">
          {location.phones.map((phone, idx) => (
            <a
              key={idx}
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-[#703a95]"
            >
              <Phone className="h-4 w-4 flex-shrink-0 text-[#703a95]" />
              {phone}
            </a>
          ))}
        </div>

        {/* Get Directions button */}
        <a
          href={location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-[#703a95] px-4 py-2.5 text-sm font-medium text-[#703a95] transition-colors hover:bg-[#703a95] hover:text-white"
        >
          Get Directions
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}
