"use client";

import Link from "next/link";
import Image from "next/image";

/**
 * Social media and contact icons.
 */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

/**
 * Personio-inspired footer with glassmorphism card overlay on background image.
 * Features large brand text at bottom, app store badges, and organized link columns.
 */
export function Footer() {
  return (
    <footer className="relative min-h-[180vh] md:min-h-[120vh]">
      {/* Background Image */}
      <Image
        src="/images/stock/footer-bg.png"
        alt="Team collaboration in office"
        fill
        className="object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* Main Content Card */}
      <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-12">
        <div className="relative max-w-7xl mx-auto">
          {/* Glassmorphism Card with accent border */}
          <div className="relative rounded-t-[32px] lg:rounded-t-[48px] bg-gradient-to-br from-black/70 via-black/60 to-violet-950/40 backdrop-blur-2xl border border-white/10 border-b-0 overflow-hidden">
            {/* Subtle purple glow accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative px-8 pt-12 pb-8 lg:px-14 lg:pt-16">
              {/* Top Section: Slogan centered */}
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  RadixHR powers the people
                  <span className="text-violet-400"> behind your business.</span>
                </h2>
              </div>

              {/* Links Grid - Horizontal layout */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
                {/* Features */}
                <div>
                  <span className="text-xs font-semibold text-violet-400/80 uppercase tracking-wider">Features</span>
                  <div className="flex flex-col gap-2.5 mt-4">
                    <Link href="/features/employees" className="text-sm text-white/80 hover:text-white transition-colors">Employee Management</Link>
                    <Link href="/features/leave" className="text-sm text-white/80 hover:text-white transition-colors">Leave Management</Link>
                    <Link href="/features/compliance" className="text-sm text-white/80 hover:text-white transition-colors">Compliance</Link>
                    <Link href="/features/payroll" className="text-sm text-white/80 hover:text-white transition-colors">Payroll</Link>
                  </div>
                </div>

                {/* More Features - No title */}
                <div>
                  <div className="flex flex-col gap-2.5 mt-9">
                    <Link href="/features/attendance" className="text-sm text-white/80 hover:text-white transition-colors">Attendance</Link>
                    <Link href="/features/reports" className="text-sm text-white/80 hover:text-white transition-colors">Reports & Analytics</Link>
                    <Link href="/features/ai" className="text-sm text-white/80 hover:text-white transition-colors">RadixHR AI</Link>
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <span className="text-xs font-semibold text-violet-400/80 uppercase tracking-wider">Quick Links</span>
                  <div className="flex flex-col gap-2.5 mt-4">
                    <Link href="/book-demo" className="text-sm text-white/80 hover:text-white transition-colors">Book Your Free Demo</Link>
                    <Link href="/gratuity-calculator" className="text-sm text-white/80 hover:text-white transition-colors">Gratuity Calculator</Link>
                    <Link href="/blog" className="text-sm text-white/80 hover:text-white transition-colors">Blog</Link>
                    <Link href="/contact" className="text-sm text-white/80 hover:text-white transition-colors">Contact Us</Link>
                    <Link href="/terms" className="text-sm text-white/80 hover:text-white transition-colors">Terms of Service</Link>
                  </div>
                </div>

                {/* Connect */}
                <div>
                  <span className="text-xs font-semibold text-violet-400/80 uppercase tracking-wider">Connect</span>
                  <div className="mt-4 space-y-4">
                    {/* Social Icons */}
                    <div className="flex items-center gap-1 md:gap-3">
                      <div>
                        <Link
                          href="https://www.linkedin.com/company/radix-hr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-violet-500 hover:text-white"
                          aria-label="LinkedIn"
                        >
                          <LinkedInIcon className="h-4 w-4" />
                        </Link>
                      </div>
                      <div>
                        <Link
                          href="https://twitter.com/radix_hr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-violet-500 hover:text-white"
                          aria-label="Twitter"
                        >
                          <TwitterIcon className="h-4 w-4" />
                        </Link>
                      </div>
                      <div>
                        <Link
                          href="https://www.instagram.com/radix_hr/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-violet-500 hover:text-white"
                          aria-label="Instagram"
                        >
                          <InstagramIcon className="h-4 w-4" />
                        </Link>
                      </div>
                      <div>
                        <Link
                          href="https://www.facebook.com/radixhrapp"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-violet-500 hover:text-white"
                          aria-label="Facebook"
                        >
                          <FacebookIcon className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                    {/* Contact Info */}
                    <div className="space-y-2">
                      <Link
                        href="mailto:info@radixhr.com"
                        className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                      >
                        <MailIcon className="h-4 w-4" />
                        <span>info@radixhr.com</span>
                      </Link>
                      <Link
                        href="tel:+971528621714"
                        className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                      >
                        <PhoneIcon className="h-4 w-4" />
                        <span>+971 52 86 21714</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section: App Store & Copyright */}
              <div className="pt-8 border-t border-white/10 pb-20 lg:pb-8">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href="https://apps.apple.com/ae/app/radixhr/id6449382907"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-transform hover:scale-105"
                    >
                      <Image
                        src="/images/appStore.webp"
                        alt="Download on the App Store"
                        width={110}
                        height={36}
                        className="h-[36px] w-auto"
                      />
                    </Link>
                    <Link
                      href="https://play.google.com/store/apps/details?id=com.radix_touch&hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-transform hover:scale-105"
                    >
                      <Image
                        src="/images/playStore.webp"
                        alt="Get it on Google Play"
                        width={110}
                        height={36}
                        className="h-[36px] w-auto"
                      />
                    </Link>
                  </div>
                  <p className="text-[11px] text-white/40">
                    © {new Date().getFullYear()} RadixHR. All rights reserved.
                  </p>
                </div>
              </div>
            </div>

            {/* Big brand text - absolute positioned at bottom right */}
            <h1 className="absolute bottom-0 left-[4px] md:left-auto md:right-8 lg:right-14 text-[80px] md:text-[120px] lg:text-[180px] font-black text-white/90 leading-none tracking-tighter select-none translate-y-[15%]">
              Radix<span className="text-violet-400">HR</span>
            </h1>
          </div>
        </div>
      </div>
    </footer>
  );
}
