"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Bell,
  Settings,
  Users,
  AlertTriangle,
} from "lucide-react";

/**
 * Features section for the Leave Management page with alternating layout.
 * Showcases leave management capabilities with product mockup illustrations.
 */
export function LeaveFeatures() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 overflow-hidden">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            Features
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            Everything you need to manage
            <br />
            leave and time-off
          </h2>
        </div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Feature 1: Employee Leave Portal - Mockup Left */}
          <FeatureRow
            title="Request leave in seconds"
            bullets={[
              "Employees can submit leave requests through a simple portal—select dates, choose leave type, add notes, and submit for approval instantly.",
              "View real-time leave balances, upcoming holidays, and team availability all in one place. Half-day requests and emergency contact fields supported.",
            ]}
            mockup={<EmployeePortalMockup />}
            reverse={false}
          />

          {/* Feature 2: Leave Policies & Types - Mockup Right */}
          <FeatureRow
            title="Flexible leave policies"
            bullets={[
              "Create custom leave types for your organization—annual, sick, maternity, paternity, bereavement, and more. Each with its own color, rules, and entitlements.",
              "Configure accrual methods (fixed, monthly accrued, unlimited), carryover limits, encashment rules, and tiered allowances based on years of service.",
            ]}
            mockup={<PolicyConfigMockup />}
            reverse={true}
          />

          {/* Feature 3: Approval Workflow - Mockup Left */}
          <FeatureRow
            title="Streamlined approvals"
            bullets={[
              "Managers receive instant notifications for leave requests. Review, approve, or reject with a single click—from desktop or mobile.",
              "Multi-level approval workflows, team clash detection, and automatic balance updates. Full audit trail for every request.",
            ]}
            mockup={<ApprovalWorkflowMockup />}
            reverse={false}
          />

          {/* Feature 4: Notifications & Integrations - Mockup Right */}
          <FeatureRow
            title="Stay connected everywhere"
            bullets={[
              "Get notified about leave requests, approvals, and updates through your preferred channels—WhatsApp, Gmail, Slack, or Microsoft Teams.",
              "Automatic sync with team calendars and payroll. No more manual tracking or missed notifications.",
            ]}
            mockup={<IntegrationsMockup />}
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
 * Employee leave portal mockup component.
 * Shows leave request form, balance cards, and team calendar view.
 */
function EmployeePortalMockup() {
  const balances = [
    { type: "Annual", days: 15, color: "purple" },
    { type: "Sick", days: 8, color: "blue" },
    { type: "Personal", days: 3, color: "violet" },
  ];

  const upcomingLeave = [
    { date: "Jan 25-26", type: "Annual", status: "approved" },
    { date: "Feb 14", type: "Sick", status: "pending" },
  ];

  const teamOut = [
    { name: "Ahmed", dates: "Jan 20-22", avatar: "https://i.pravatar.cc/150?img=68" },
    { name: "Fatima", dates: "Jan 28", avatar: "https://i.pravatar.cc/150?img=44" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-fuchsia-50 to-purple-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">My Leave</h4>
          <button className="rounded-lg bg-[#703a95] px-3 py-1.5 text-xs font-medium text-white">
            + Request
          </button>
        </div>

        {/* Balance Cards */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          {balances.map((balance, index) => (
            <div
              key={index}
              className={`rounded-xl p-3 text-center ${
                balance.color === "purple"
                  ? "bg-purple-50"
                  : balance.color === "blue"
                    ? "bg-blue-50"
                    : "bg-violet-50"
              }`}
            >
              <div
                className={`text-2xl font-bold ${
                  balance.color === "purple"
                    ? "text-[#703a95]"
                    : balance.color === "blue"
                      ? "text-blue-600"
                      : "text-violet-600"
                }`}
              >
                {balance.days}
              </div>
              <div
                className={`text-xs ${
                  balance.color === "purple"
                    ? "text-[#703a95]"
                    : balance.color === "blue"
                      ? "text-blue-600"
                      : "text-violet-600"
                }`}
              >
                {balance.type}
              </div>
              <div className="text-[10px] text-zinc-400">days available</div>
            </div>
          ))}
        </div>

        {/* Upcoming Leave */}
        <div className="mb-5 border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Upcoming Leave
          </h5>
          <div className="space-y-2">
            {upcomingLeave.map((leave, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-zinc-400" />
                  <span className="text-sm font-medium text-zinc-700">
                    {leave.date}
                  </span>
                  <span className="text-xs text-zinc-500">{leave.type}</span>
                </div>
                <span
                  className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                    leave.status === "approved"
                      ? "bg-green-50 text-green-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {leave.status === "approved" ? (
                    <CheckCircle className="h-3 w-3" />
                  ) : (
                    <Clock className="h-3 w-3" />
                  )}
                  {leave.status === "approved" ? "Approved" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Team Out */}
        <div className="border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Team Out
          </h5>
          <div className="space-y-2">
            {teamOut.map((member, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="font-medium text-zinc-700">{member.name}</span>
                <span className="text-zinc-400">-</span>
                <span className="text-zinc-500">{member.dates}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Leave policy configuration mockup component.
 * Shows leave types list and policy settings panel.
 */
function PolicyConfigMockup() {
  const leaveTypes = [
    { name: "Annual Leave", days: "30 days/year", color: "bg-[#703a95]" },
    { name: "Sick Leave", days: "15 days/year", color: "bg-blue-500" },
    { name: "Maternity", days: "90 days", color: "bg-violet-500" },
    { name: "Paternity", days: "5 days", color: "bg-orange-500" },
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
          <h4 className="text-xl font-semibold text-zinc-900">Leave Policies</h4>
          <button className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-600">
            + Create
          </button>
        </div>

        {/* Leave Types */}
        <div className="mb-5">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Leave Types
          </h5>
          <div className="space-y-2">
            {leaveTypes.map((type, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-zinc-100 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${type.color}`} />
                  <span className="text-sm font-medium text-zinc-700">
                    {type.name}
                  </span>
                </div>
                <span className="text-xs text-zinc-500">{type.days}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Policy Settings */}
        <div className="border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Policy Settings
          </h5>
          <div className="space-y-2 rounded-lg bg-zinc-50 p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Accrual</span>
              <span className="font-medium text-zinc-900">
                Monthly (2.5 days)
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Carryover</span>
              <span className="font-medium text-zinc-900">Max 5 days</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Encashment</span>
              <span className="font-medium text-zinc-900">Up to 10 days</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Probation</span>
              <span className="font-medium text-zinc-900">90 days wait</span>
            </div>
          </div>
        </div>

        {/* Settings Icon Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Settings className="h-4 w-4" />
            <span>4 leave types configured</span>
          </div>
          <button className="text-xs font-medium text-violet-600 hover:underline">
            Edit All →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Approval workflow mockup component.
 * Shows pending approval queue with approve/reject actions.
 */
function ApprovalWorkflowMockup() {
  const pendingRequests = [
    {
      name: "Sarah Ahmed",
      avatar: "https://i.pravatar.cc/150?img=47",
      type: "Annual Leave",
      dates: "Jan 25-26 (2 days)",
      reason: "Family event",
      hasClash: false,
    },
    {
      name: "Omar Khalil",
      avatar: "https://i.pravatar.cc/150?img=53",
      type: "Sick Leave",
      dates: "Jan 28 (1 day)",
      reason: "Doctor appointment",
      hasClash: true,
      clashWith: "Ahmed also out",
    },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 p-6 md:p-10">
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
            Pending Approvals
          </h4>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
            3 new
          </span>
        </div>

        {/* Pending Requests */}
        <div className="space-y-4">
          {pendingRequests.map((request, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-100 p-4"
            >
              {/* Employee Info */}
              <div className="mb-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={request.avatar}
                  alt={request.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-zinc-900">{request.name}</div>
                  <div className="text-xs text-zinc-500">
                    {request.type} • {request.dates}
                  </div>
                </div>
              </div>

              {/* Reason */}
              <div className="mb-3 rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
                &quot;{request.reason}&quot;
              </div>

              {/* Clash Warning */}
              {request.hasClash && (
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Team clash: {request.clashWith}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#703a95] py-2 text-xs font-medium text-white">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Approve
                </button>
                <button className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-zinc-100 py-2 text-xs font-medium text-zinc-600">
                  <XCircle className="h-3.5 w-3.5" />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Users className="h-4 w-4" />
            <span>Viewing requests for your team</span>
          </div>
          <button className="text-xs font-medium text-blue-600 hover:underline">
            View All →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Integrations mockup component.
 * Shows notification channels and recent notification activity.
 */
function IntegrationsMockup() {
  const recentNotifications = [
    { message: "Leave approved - Sarah", channel: "WhatsApp", status: "sent" },
    { message: "New request - Omar", channel: "Email", status: "sent" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-orange-50 to-amber-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">Notifications</h4>
          <button className="rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-600">
            Settings
          </button>
        </div>

        {/* Integration Cards */}
        <div className="mb-5 grid grid-cols-2 gap-3">
          {/* WhatsApp */}
          <div className="flex flex-col items-center justify-center rounded-xl bg-zinc-50 p-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#25D366]">
              <WhatsAppIcon />
            </div>
            <span className="text-sm font-medium text-zinc-700">WhatsApp</span>
            <span className="mt-1 text-xs text-[#703a95]">✓ Active</span>
          </div>

          {/* Gmail */}
          <div className="flex flex-col items-center justify-center rounded-xl bg-zinc-50 p-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
              <Image
                src="/images/logos/gmail.svg"
                alt="Gmail"
                width={24}
                height={24}
                className="h-6 w-6"
              />
            </div>
            <span className="text-sm font-medium text-zinc-700">Gmail</span>
            <span className="mt-1 text-xs text-[#703a95]">✓ Active</span>
          </div>

          {/* Slack */}
          <div className="flex flex-col items-center justify-center rounded-xl bg-zinc-50 p-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
              <Image
                src="/images/logos/slack.svg"
                alt="Slack"
                width={24}
                height={24}
                className="h-6 w-6"
              />
            </div>
            <span className="text-sm font-medium text-zinc-700">Slack</span>
            <span className="mt-1 text-xs text-[#703a95]">✓ Active</span>
          </div>

          {/* Teams */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 p-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100">
              <Image
                src="/images/logos/teams.svg"
                alt="Microsoft Teams"
                width={24}
                height={24}
                className="h-6 w-6 opacity-50"
              />
            </div>
            <span className="text-sm font-medium text-zinc-700">Teams</span>
            <span className="mt-1 text-xs text-zinc-400">Connect</span>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Recent Notifications
          </h5>
          <div className="space-y-2">
            {recentNotifications.map((notification, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-sm"
              >
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-zinc-700">{notification.message}</span>
                <span className="text-zinc-400">({notification.channel})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Bell className="h-4 w-4" />
            <span>3 channels active</span>
          </div>
          <button className="text-xs font-medium text-orange-600 hover:underline">
            Manage →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * WhatsApp brand icon SVG component.
 * Renders the official WhatsApp logo in white.
 */
function WhatsAppIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
