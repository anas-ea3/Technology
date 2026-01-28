"use client";

import { motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Users,
  Smartphone,
  CheckCircle,
  AlertCircle,
  Fingerprint,
  DollarSign,
  Calculator,
  RefreshCw,
  Wifi,
} from "lucide-react";

/**
 * Features section for the Attendance page with alternating layout.
 * Showcases attendance and time tracking capabilities with product mockup illustrations.
 */
export function AttendanceFeatures() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 overflow-hidden">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Features
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            Everything you need to track
            <br />
            attendance and time
          </h2>
        </div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Feature 1: Mobile App & Location - Mockup Left */}
          <FeatureRow
            title="Clock in from anywhere"
            bullets={[
              "Dedicated mobile app lets employees clock in from anywhere—with GPS verification, photo capture, and offline support for remote teams.",
              "Set up geofence boundaries around your office locations. Employees can only clock in when within the designated area—perfect for field teams and multi-location businesses.",
            ]}
            mockup={<MobileLocationMockup />}
            reverse={false}
          />

          {/* Feature 2: HR Attendance Dashboard - Mockup Right */}
          <FeatureRow
            title="Complete attendance overview"
            bullets={[
              "HR gets a single dashboard to view all employee attendance—time-in, time-out, total hours, overtime, and every clock-in attempt with timestamps.",
              "Configure lockout policies for security, review failed attempts, approve missed punch requests, and manage corrections with full audit trails.",
            ]}
            mockup={<AttendanceDashboardMockup />}
            reverse={true}
          />

          {/* Feature 3: Biometric Integration - Mockup Left */}
          <FeatureRow
            title="Biometric device integration"
            bullets={[
              "Connect fingerprint scanners, facial recognition systems, and access control devices. Attendance data syncs automatically in real-time.",
              "Support for major biometric hardware brands with automatic device health monitoring and offline data sync when connectivity is restored.",
            ]}
            mockup={<BiometricMockup />}
            reverse={false}
          />

          {/* Feature 4: Payroll Integration - Mockup Right */}
          <FeatureRow
            title="Automatic payroll sync"
            bullets={[
              "Attendance data flows directly to payroll calculations. Total hours, overtime, late arrivals, and early departures are all tracked automatically.",
              "No manual data entry or spreadsheet exports—wages are calculated accurately based on real attendance records with complete audit trails.",
            ]}
            mockup={<PayrollMockup />}
            reverse={true}
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Feature row component with alternating mockup/content layout.
 * Displays a product mockup alongside feature description and bullet points.
 */
interface FeatureRowProps {
  title: string;
  bullets: string[];
  mockup: React.ReactNode;
  reverse: boolean;
}

function FeatureRow({ title, bullets, mockup, reverse }: FeatureRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`grid items-center gap-12 lg:gap-16 ${
        reverse
          ? "lg:grid-cols-[2fr_3fr] lg:[&>*:first-child]:order-2"
          : "lg:grid-cols-[3fr_2fr]"
      }`}
    >
      {/* Mockup */}
      <div>{mockup}</div>

      {/* Content */}
      <div>
        <h3 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          {title}
        </h3>

        <div className="space-y-4">
          {bullets.map((bullet, index) => (
            <p key={index} className="text-lg leading-relaxed text-zinc-600">
              {bullet}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Combined mobile app and location mockup component.
 * Shows mobile interface with clock-in and geofence verification.
 */
function MobileLocationMockup() {
  const activities = [
    { time: "09:00 AM", action: "Clock In", location: "Office", status: "success" },
    { time: "01:00 PM", action: "Break", location: "Office", status: "success" },
    { time: "02:00 PM", action: "Resume", location: "Office", status: "success" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-center"
      >
        {/* Mobile Phone Mockup */}
        <div className="w-[240px] overflow-hidden rounded-[2rem] border border-zinc-200/60 bg-white shadow-sm">
          {/* Phone Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-3 text-white">
            <span className="text-xs font-semibold">RadixHR Mobile</span>
            <span className="text-[10px]">9:00 AM</span>
          </div>

          {/* User Profile */}
          <div className="border-b border-zinc-100 p-4 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.pravatar.cc/150?img=47"
              alt="Sarah Ahmed"
              className="mx-auto h-12 w-12 rounded-full object-cover ring-2 ring-blue-100"
            />
            <div className="mt-2">
              <div className="text-sm font-semibold text-zinc-900">Sarah Ahmed</div>
              <div className="text-xs text-zinc-500">Product Designer</div>
            </div>
          </div>

          {/* Clock In Button */}
          <div className="p-4">
            <button className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 py-3 text-center text-white shadow-lg shadow-blue-500/25">
              <Clock className="mx-auto mb-1 h-5 w-5" />
              <span className="text-sm font-semibold">CLOCK IN</span>
              <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-blue-100">
                <MapPin className="h-2.5 w-2.5" />
                Office - 50m away
              </div>
            </button>
          </div>

          {/* Activity Log */}
          <div className="border-t border-zinc-100 p-4">
            <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Today&apos;s Activity
            </h4>
            <div className="space-y-2">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-center gap-2 text-xs">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  <span className="font-medium text-zinc-700">{activity.time}</span>
                  <span className="text-zinc-500">{activity.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Geofence Card */}
        <div className="w-[200px] overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-4 shadow-sm">
          <h4 className="mb-3 text-sm font-semibold text-zinc-900">Geofence</h4>

          {/* Mini Map */}
          <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-50 to-green-100">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-emerald-400 bg-emerald-100/50">
                <MapPin className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[8px] font-bold text-white ring-2 ring-white">
                <Smartphone className="h-2.5 w-2.5" />
              </div>
            </div>
          </div>

          {/* Zones */}
          <div className="space-y-2">
            {[
              { name: "Head Office", status: "Inside" },
              { name: "Branch Dubai", status: "Outside" },
            ].map((zone, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <span className="text-zinc-600">{zone.name}</span>
                <span className={`rounded-full px-2 py-0.5 font-medium ${
                  zone.status === "Inside"
                    ? "bg-green-50 text-green-600"
                    : "bg-zinc-100 text-zinc-500"
                }`}>
                  {zone.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Attendance dashboard mockup component.
 * Shows a table view of all employees with attendance data and attempt tracking.
 */
function AttendanceDashboardMockup() {
  const employees = [
    { name: "Sarah A.", avatar: "https://i.pravatar.cc/150?img=47", timeIn: "09:00", timeOut: "18:00", hours: "8:00", attempts: 1, status: "ok" },
    { name: "Ahmed K.", avatar: "https://i.pravatar.cc/150?img=68", timeIn: "08:45", timeOut: "17:30", hours: "7:45", attempts: 2, status: "ok" },
    { name: "Fatima H.", avatar: "https://i.pravatar.cc/150?img=44", timeIn: "09:15", timeOut: "--:--", hours: "--", attempts: 3, status: "warning" },
    { name: "Omar M.", avatar: "https://i.pravatar.cc/150?img=53", timeIn: "08:30", timeOut: "18:30", hours: "9:00", attempts: 1, status: "ok" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-violet-50 to-purple-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">
            Attendance Dashboard
          </h4>
          <button className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-600">
            Jan 2024 ▼
          </button>
        </div>

        {/* Table */}
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs font-medium text-zinc-400">
              <th className="pb-3 font-medium">
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  Employee
                </div>
              </th>
              <th className="pb-3 font-medium">In</th>
              <th className="pb-3 font-medium">Out</th>
              <th className="pb-3 font-medium">Hrs</th>
              <th className="pb-3 font-medium">Tries</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {employees.map((emp, index) => (
              <tr key={index}>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={emp.avatar}
                      alt={emp.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span className="font-medium text-zinc-900">{emp.name}</span>
                  </div>
                </td>
                <td className="py-3 text-zinc-600">{emp.timeIn}</td>
                <td className="py-3 text-zinc-600">{emp.timeOut}</td>
                <td className="py-3 text-zinc-600">{emp.hours}</td>
                <td className="py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      emp.status === "warning"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {emp.attempts}
                    {emp.status === "warning" && (
                      <AlertCircle className="h-3 w-3" />
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-violet-100">
              <AlertCircle className="h-3 w-3 text-violet-600" />
            </div>
            <span>Lockout Policy: 3 failed attempts</span>
          </div>
          <button className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-600">
            1 Pending Request →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Biometric integration mockup component.
 * Shows connected biometric devices with sync status.
 */
function BiometricMockup() {
  const devices = [
    { name: "Main Entrance", type: "Fingerprint", status: "Online", synced: "2 min ago" },
    { name: "Floor 2 Entry", type: "Face Recognition", status: "Online", synced: "1 min ago" },
    { name: "Warehouse Gate", type: "Fingerprint", status: "Offline", synced: "Pending" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-indigo-50 to-blue-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">
            Biometric Devices
          </h4>
          <button className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600">
            + Add Device
          </button>
        </div>

        {/* Device Stats */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-center">
            <div className="text-2xl font-bold text-green-600">2</div>
            <div className="text-xs text-green-600">Online</div>
          </div>
          <div className="rounded-xl bg-zinc-100 p-3 text-center">
            <div className="text-2xl font-bold text-zinc-600">1</div>
            <div className="text-xs text-zinc-500">Offline</div>
          </div>
          <div className="rounded-xl bg-blue-50 p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">156</div>
            <div className="text-xs text-blue-600">Today</div>
          </div>
        </div>

        {/* Device List */}
        <div className="space-y-3">
          {devices.map((device, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-xl border border-zinc-100 p-4"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  device.status === "Online" ? "bg-indigo-100" : "bg-zinc-100"
                }`}>
                  <Fingerprint className={`h-5 w-5 ${
                    device.status === "Online" ? "text-indigo-600" : "text-zinc-400"
                  }`} />
                </div>
                <div>
                  <div className="font-medium text-zinc-900">{device.name}</div>
                  <div className="text-xs text-zinc-500">{device.type}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  device.status === "Online" ? "text-green-600" : "text-zinc-400"
                }`}>
                  <Wifi className="h-3 w-3" />
                  {device.status}
                </div>
                <div className="text-[10px] text-zinc-400">Synced: {device.synced}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Sync All Button */}
        <div className="mt-4 flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-zinc-600">
            <RefreshCw className="h-4 w-4 text-green-500" />
            <span>Auto-sync enabled</span>
          </div>
          <button className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm">
            Sync All
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Payroll integration mockup component.
 * Shows attendance data flowing to payroll calculations.
 */
function PayrollMockup() {
  const payrollData = [
    { name: "Sarah A.", hours: "176h", overtime: "8h", amount: "AED 12,400" },
    { name: "Ahmed K.", hours: "168h", overtime: "4h", amount: "AED 10,800" },
    { name: "Fatima H.", hours: "160h", overtime: "0h", amount: "AED 9,500" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">
            Payroll Integration
          </h4>
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
            <CheckCircle className="mr-1 inline h-3 w-3" />
            Synced
          </span>
        </div>

        {/* Flow Diagram */}
        <div className="mb-5 flex items-center justify-center gap-2 rounded-xl bg-zinc-50 py-4">
          <div className="flex items-center gap-2 rounded-lg bg-blue-100 px-3 py-2">
            <Clock className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-700">Attendance</span>
          </div>
          <div className="text-zinc-400">→</div>
          <div className="flex items-center gap-2 rounded-lg bg-emerald-100 px-3 py-2">
            <Calculator className="h-4 w-4 text-emerald-600" />
            <span className="text-xs font-medium text-emerald-700">Calculate</span>
          </div>
          <div className="text-zinc-400">→</div>
          <div className="flex items-center gap-2 rounded-lg bg-amber-100 px-3 py-2">
            <DollarSign className="h-4 w-4 text-amber-600" />
            <span className="text-xs font-medium text-amber-700">Payroll</span>
          </div>
        </div>

        {/* Payroll Preview Table */}
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs font-medium text-zinc-400">
              <th className="pb-3 font-medium">Employee</th>
              <th className="pb-3 font-medium">Hours</th>
              <th className="pb-3 font-medium">OT</th>
              <th className="pb-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {payrollData.map((emp, index) => (
              <tr key={index}>
                <td className="py-3 font-medium text-zinc-900">{emp.name}</td>
                <td className="py-3 text-zinc-600">{emp.hours}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    emp.overtime !== "0h"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-zinc-100 text-zinc-500"
                  }`}>
                    {emp.overtime}
                  </span>
                </td>
                <td className="py-3 text-right font-medium text-emerald-600">{emp.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Summary */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="text-xs text-zinc-500">
            January 2024 • Auto-calculated from attendance
          </div>
          <div className="text-sm font-semibold text-zinc-900">
            Total: AED 32,700
          </div>
        </div>
      </motion.div>
    </div>
  );
}
