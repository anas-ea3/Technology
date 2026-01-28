"use client";

import Image from "next/image";
import {
  Clock,
  CheckCircle2,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { AIShowcase } from "./AIShowcase";

/**
 * Features section with Bento Grid layout.
 */
export function FeaturesBento() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdf4ff] to-[#fce7f3] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 overflow-hidden">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            Explore Features
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            Everything you need to
            <br />
            run HR effortlessly
          </h2>
        </div>

        {/* Bento Grid - 12 column base */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">

          {/* Row 1 */}
          {/* Payroll - 7 cols */}
          <div className="relative min-h-[400px] overflow-hidden rounded-2xl md:col-span-7">
            {/* Background Image */}
            <Image
              src="/images/stock/features/payroll.jpg"
              alt="Professional working on financial documents"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Label */}
            <span className="absolute left-5 top-5 text-xs font-semibold uppercase tracking-wider text-[#703a95]">
              Payroll
            </span>

            {/* Content Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl font-bold text-white">Process salaries with confidence</h3>
              <p className="mt-1 text-sm text-white/80">
                From salary calculations to WPS export—streamlined workflows for every pay type.
              </p>

              {/* Feature Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "WPS Export",
                  "Multiple Salary Types",
                  "Automated Workflows",
                  "Bulk Processing",
                ].map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Attendance + People Management + Compliance stacked */}
          <div className="flex flex-col gap-4 md:col-span-5 md:row-span-3">
            {/* Attendance */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">Attendance</span>
              <h3 className="mt-1 text-lg font-bold text-zinc-900">Smart time tracking that just works</h3>
              <p className="mt-1 text-sm text-zinc-500">Auto-sync with biometric devices, geofencing, and shift management—all in one place.</p>

              {/* Visual: Attendance UI Mockup */}
              <div className="mt-4 rounded-xl border border-zinc-100 bg-gradient-to-br from-zinc-50 to-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#703a95]">
                        <Clock className="h-5 w-5 text-white" />
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">09:02 AM</div>
                      <div className="text-xs text-zinc-500">Clock In</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-zinc-400">Location</div>
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                      Dubai Office
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <div className="flex-1 rounded-lg bg-[#703a95]/5 px-2 py-1.5 text-center">
                    <div className="text-[10px] text-zinc-400">Biometric</div>
                    <div className="text-xs font-semibold text-[#703a95]">Synced</div>
                  </div>
                  <div className="flex-1 rounded-lg bg-[#703a95]/5 px-2 py-1.5 text-center">
                    <div className="text-[10px] text-zinc-400">Geofence</div>
                    <div className="text-xs font-semibold text-[#703a95]">Verified</div>
                  </div>
                  <div className="flex-1 rounded-lg bg-[#703a95]/5 px-2 py-1.5 text-center">
                    <div className="text-[10px] text-zinc-400">Shift</div>
                    <div className="text-xs font-semibold text-[#703a95]">9AM-6PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* People Management */}
            <div className="rounded-2xl border border-zinc-200 bg-[#703a95]/5 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">People Management</span>
              <h3 className="mt-1 text-lg font-bold text-zinc-900">From onboarding to offboarding, all in one place.</h3>
              <p className="mt-1 text-sm text-zinc-500">Manage employee profiles, documents, and lifecycle events seamlessly.</p>

              {/* Stacked Employee Cards Visual */}
              <div className="relative mt-6 flex h-52 items-center justify-center">
                {/* Far Back Card */}
                <div className="absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-[65%] rounded-2xl border border-zinc-200 bg-white/80 p-2 shadow-sm">
                  <div className="flex flex-col items-center">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full bg-zinc-200">
                      <Image src="/images/stock/avatars/male-1.jpg" alt="" fill className="object-cover" />
                    </div>
                    <div className="mt-1 text-[10px] font-semibold text-zinc-900">Finance Lead</div>
                  </div>
                </div>

                {/* Back Left Card */}
                <div className="absolute left-2 top-1/2 z-[1] w-28 -translate-y-1/2 -rotate-12 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm">
                  <div className="flex flex-col items-center">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full bg-zinc-200">
                      <Image src="/images/stock/avatars/female-1.jpg" alt="" fill className="object-cover" />
                    </div>
                    <div className="mt-2 text-xs font-semibold text-zinc-900">HR Manager</div>
                    <div className="mt-1 text-[10px] text-zinc-400">Status</div>
                    <div className="mt-0.5 text-[10px] font-medium text-green-600">Active</div>
                  </div>
                </div>

                {/* Center Card (Main) */}
                <div className="relative z-10 w-36 rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
                  <div className="flex flex-col items-center">
                    <div className="relative h-16 w-16 overflow-hidden rounded-full bg-zinc-200">
                      <Image src="/images/stock/avatars/male-2.jpg" alt="" fill className="object-cover" />
                    </div>
                    <div className="mt-3 text-sm font-bold text-zinc-900">Senior Developer</div>
                    <div className="mt-2 w-full">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-zinc-400">Tenure</span>
                        <span className="font-semibold text-zinc-700">2.5 yrs</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-100">
                        <div className="h-full w-3/4 rounded-full bg-[#703a95]" />
                      </div>
                    </div>
                    <div className="mt-3 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700">
                      Active
                    </div>
                  </div>
                </div>

                {/* Back Right Card */}
                <div className="absolute right-2 top-1/2 z-[1] w-28 -translate-y-1/2 rotate-12 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm">
                  <div className="flex flex-col items-center">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full bg-zinc-200">
                      <Image src="/images/stock/avatars/female-2.jpg" alt="" fill className="object-cover" />
                    </div>
                    <div className="mt-2 text-xs font-semibold text-zinc-900">Designer</div>
                    <div className="mt-1 text-[10px] text-zinc-400">Status</div>
                    <div className="mt-0.5 text-[10px] font-medium text-amber-600">Onboarding</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance */}
            <div className="relative flex-1 overflow-hidden rounded-2xl">
              {/* Background Image */}
              <Image
                src="/images/stock/features/compliance.jpg"
                alt="Professional reviewing compliance documents"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />

              {/* Label */}
              <span className="absolute left-5 top-5 text-xs font-semibold uppercase tracking-wider text-[#703a95]">
                Compliance
              </span>

              {/* Content Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg font-bold text-white">Stay compliant without the stress</h3>
                <p className="mt-1 text-sm text-white/80">UAE labor laws, WPS, and gratuity—automated.</p>

                {/* Compliance Features */}
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                    <span className="text-xs font-medium text-white">WPS Ready</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#a855f7]" />
                    <span className="text-xs font-medium text-white">Gratuity Calculations</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                    <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                    <span className="text-xs font-medium text-white">Expiry Alerts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          {/* Recruiting - 7 cols */}
          <div className="self-start rounded-2xl border border-zinc-200 bg-white p-5 md:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">Recruiting</span>
            <h3 className="mt-1 text-lg font-bold text-zinc-900">Hire smarter, faster</h3>
            <p className="mt-1 text-sm text-zinc-500">Streamlined hiring pipeline from job posting to offer letter.</p>

            {/* Hiring Pipeline Visual */}
            <div className="mt-4 space-y-3">
              {/* Pipeline Stages */}
              <div className="flex items-center gap-2">
                {[
                  { label: "Applied", count: 24, active: true },
                  { label: "Screening", count: 12, active: true },
                  { label: "Interview", count: 5, active: true },
                  { label: "Offer", count: 2, active: false },
                ].map((stage) => (
                  <div key={stage.label} className="flex-1">
                    <div className={`h-2 rounded-full ${stage.active ? "bg-[#703a95]" : "bg-zinc-200"}`} />
                    <div className="mt-1.5 text-center">
                      <div className="text-xs text-zinc-500">{stage.label}</div>
                      <div className={`text-sm font-semibold ${stage.active ? "text-[#703a95]" : "text-zinc-400"}`}>{stage.count}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Top Candidates - Desktop: 2 cols, Mobile: 1 col with simplified cards */}
              <div className="hidden gap-2 pt-2 md:grid md:grid-cols-2">
                {[
                  { name: "Nadia Al-Rashid", role: "Senior Designer", stage: "Interview", match: 92 },
                  { name: "Ahmed Khalil", role: "Product Manager", stage: "Screening", match: 88 },
                  { name: "Fatima Hassan", role: "Frontend Dev", stage: "Interview", match: 85 },
                  { name: "Omar Youssef", role: "Data Analyst", stage: "Applied", match: 79 },
                ].map((candidate) => (
                  <div key={candidate.name} className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-[#703a95]/30 to-[#703a95]/10" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-zinc-900">{candidate.name}</div>
                        <div className="text-xs text-zinc-500">{candidate.role}</div>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-xs font-semibold text-green-600">{candidate.match}%</div>
                      <div className="text-[10px] text-zinc-400">{candidate.stage}</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Mobile: Show only 2 candidates in single column */}
              <div className="grid grid-cols-1 gap-2 pt-2 md:hidden">
                {[
                  { name: "Nadia Al-Rashid", role: "Senior Designer", match: 92 },
                  { name: "Ahmed Khalil", role: "Product Manager", match: 88 },
                ].map((candidate) => (
                  <div key={candidate.name} className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-[#703a95]/30 to-[#703a95]/10" />
                      <div>
                        <div className="text-sm font-medium text-zinc-900">{candidate.name}</div>
                        <div className="text-xs text-zinc-500">{candidate.role}</div>
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-green-600">{candidate.match}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3 */}
          {/* Leave Management - 7 cols */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 md:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">Leave Management</span>
            <h3 className="mt-1 text-lg font-bold text-zinc-900">Flexible leave for every team</h3>
            <p className="mt-1 text-sm text-zinc-500">Customizable leave types with configurable approval workflows.</p>

            {/* Leave Types Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {["Annual", "Sick", "Unpaid", "Maternity", "Compassionate"].map((type) => (
                <span key={type} className="rounded-full bg-[#703a95]/10 px-3 py-1 text-xs font-medium text-[#703a95]">
                  {type}
                </span>
              ))}
              <span className="rounded-full border border-dashed border-zinc-300 px-3 py-1 text-xs text-zinc-400">
                + Custom
              </span>
            </div>

            {/* Approval Workflow - Desktop */}
            <div className="mt-4 hidden md:block">
              <div className="mb-2 text-xs font-medium text-zinc-500">Approval Workflow</div>
              <div className="relative rounded-xl border border-zinc-100 bg-gradient-to-r from-zinc-50 to-white p-3">
                {/* Flow Line */}
                <div className="absolute left-[52px] right-4 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-green-400 via-[#703a95] to-zinc-200" />

                <div className="relative flex items-center justify-between">
                  {/* Employee Request */}
                  <div className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 shadow-sm ring-1 ring-green-200">
                    <div className="relative h-7 w-7 overflow-hidden rounded-full bg-zinc-200">
                      <Image src="/images/stock/avatars/male-2.jpg" alt="" fill className="object-cover" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold text-zinc-900">Ahmed</div>
                      <div className="text-[8px] text-green-600">Requested</div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="z-10 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-[10px] text-white">→</div>

                  {/* Manager */}
                  <div className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 shadow-sm ring-1 ring-[#703a95]/30">
                    <div className="relative h-7 w-7 overflow-hidden rounded-full bg-zinc-200">
                      <Image src="/images/stock/avatars/male-1.jpg" alt="" fill className="object-cover" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold text-zinc-900">Manager</div>
                      <div className="text-[8px] text-[#703a95]">Reviewing</div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="z-10 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-300 text-[10px] text-white">→</div>

                  {/* HR */}
                  <div className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 shadow-sm ring-1 ring-zinc-200">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100">
                      <span className="text-xs text-zinc-400">HR</span>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold text-zinc-400">HR Team</div>
                      <div className="text-[8px] text-zinc-400">Pending</div>
                    </div>
                  </div>

                  {/* Final - Approved */}
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 ring-1 ring-zinc-200">
                    <CheckCircle2 className="h-4 w-4 text-zinc-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Approval Workflow - Mobile: Simplified 3-step */}
            <div className="mt-4 block md:hidden">
              <div className="mb-2 text-xs font-medium text-zinc-500">Approval Workflow</div>
              <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 ring-2 ring-green-400">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-green-600">Request</span>
                </div>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-green-400 to-[#703a95]" />
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#703a95]/10 ring-2 ring-[#703a95]">
                    <span className="text-xs font-bold text-[#703a95]">2</span>
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-[#703a95]">Review</span>
                </div>
                <div className="h-0.5 flex-1 bg-zinc-200" />
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 ring-2 ring-zinc-300">
                    <span className="text-xs font-bold text-zinc-400">3</span>
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-zinc-400">Approve</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4 - Reports & AI full width */}
          <div className="rounded-2xl bg-gradient-to-r from-[#703a95] to-[#532b6e] p-5 md:p-6 md:col-span-12">
            {/* Desktop Layout */}
            <div className="hidden md:flex md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Reports & Analytics</span>
                  <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white">
                    <Sparkles className="h-3 w-3" />
                    AI-Powered
                  </span>
                </div>
                <h3 className="mt-1 text-2xl font-bold text-white">AI-driven HR insights</h3>
                <p className="mt-1 text-white/70">Smart analytics and predictive insights powered by AI.</p>
              </div>
              <div className="flex items-end gap-4">
                <div className="flex items-end gap-1">
                  {[40, 55, 45, 70, 50, 80, 60, 75, 55, 85, 65, 78].map((h, i) => (
                    <div key={i} className="w-5 rounded-t bg-white/20" style={{ height: h }} />
                  ))}
                </div>
                <div className="flex gap-3">
                  <div className="rounded-xl bg-white/10 p-3 text-center">
                    <div className="text-2xl font-bold text-white">245</div>
                    <div className="text-xs text-white/60">Employees</div>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center">
                    <div className="flex items-center gap-1 text-2xl font-bold text-green-400">
                      <TrendingUp className="h-5 w-5" />
                      12%
                    </div>
                    <div className="text-xs text-white/60">Growth</div>
                  </div>
                  <div className="rounded-xl bg-white/20 p-3 text-center ring-1 ring-white/30">
                    <div className="flex items-center gap-1 text-lg font-bold text-white">
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      AI
                    </div>
                    <div className="text-xs text-white/60">Insights</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Layout - Simplified */}
            <div className="block md:hidden">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Reports & Analytics</span>
                <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white">
                  <Sparkles className="h-3 w-3" />
                  AI-Powered
                </span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">AI-driven HR insights</h3>
              <p className="mt-1 text-sm text-white/70">Smart analytics and predictive insights powered by AI.</p>

              {/* Mobile Stats - 2 column grid */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <div className="text-xl font-bold text-white">245</div>
                  <div className="text-xs text-white/60">Employees</div>
                </div>
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-xl font-bold text-green-400">
                    <TrendingUp className="h-4 w-4" />
                    12%
                  </div>
                  <div className="text-xs text-white/60">Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Book a Demo Section */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#fdf4ff] to-[#f3e8ff] p-8 md:p-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 md:text-3xl">
                Explore intelligent HR.
              </h3>
              <p className="mt-1 text-2xl font-bold text-[#703a95] md:text-3xl">
                Our team is here to help.
              </p>
            </div>
            <div className="flex w-full max-w-md items-center gap-2">
              <input
                type="email"
                placeholder="Your work email *"
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#703a95] focus:outline-none focus:ring-2 focus:ring-[#703a95]/20"
              />
              <button className="whitespace-nowrap rounded-lg bg-[#703a95] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5c2f7a]">
                Book a demo
              </button>
            </div>
          </div>
        </div>

        {/* HR Agent Section */}
        <div className="mt-12 flex justify-center">
          <AIShowcase />
        </div>
      </div>
    </section>
  );
}
