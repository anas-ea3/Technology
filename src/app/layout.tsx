import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { OrganizationSchema } from "@/components/seo";
import { GoogleAnalytics, MicrosoftClarity, Apollo } from "@/components/analytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HR Software UAE | Payroll & Compliance | RadixHR",
    template: "%s | RadixHR",
  },
  description:
    "All-in-one HR software for UAE. WPS-compliant payroll, attendance, leave management & compliance automation.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "HR software UAE",
    "payroll software UAE",
    "WPS payroll",
    "HRMS UAE",
    "attendance tracking",
    "leave management",
    "employee management",
    "AI HR software",
    "human resources software",
    "payroll automation",
    "workforce management",
    "HR compliance UAE",
  ],
  authors: [{ name: "RadixHR" }],
  creator: "RadixHR",
  metadataBase: new URL("https://radixhr.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://radixhr.com",
    siteName: "RadixHR",
    title: "HR Software UAE | Payroll & Compliance | RadixHR",
    description:
      "All-in-one HR software for UAE. WPS-compliant payroll, attendance, leave management & compliance automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HR Software UAE | Payroll & Compliance | RadixHR",
    description:
      "All-in-one HR software for UAE. WPS-compliant payroll, attendance, leave management & compliance automation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <OrganizationSchema />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <GoogleAnalytics />
        <MicrosoftClarity />
        <Apollo />
        {children}
      </body>
    </html>
  );
}
