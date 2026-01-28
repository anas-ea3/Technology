"use client";

import { motion } from "framer-motion";
import {
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Shield,
  Calendar,
  Upload,
  Eye,
  TrendingUp,
  BarChart3,
  History,
} from "lucide-react";

/**
 * Features section for the Compliance Management page with alternating layout.
 * Showcases compliance management capabilities with product mockup illustrations.
 */
export function ComplianceFeatures() {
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
            compliance and regulations
          </h2>
        </div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Feature 1: Policy & Document Management - Mockup Left */}
          <FeatureRow
            title="Centralize your policies"
            bullets={[
              "Store all HR policies, contracts, and compliance documents in one secure location. Version control ensures everyone accesses the latest approved documents.",
              "Track employee acknowledgments and signatures digitally. Know exactly who has read and accepted each policy with timestamped records.",
            ]}
            mockup={<PolicyDocumentMockup />}
            reverse={false}
          />

          {/* Feature 2: Compliance Tracking - Mockup Right */}
          <FeatureRow
            title="Never miss a deadline"
            bullets={[
              "Automated reminders for visa renewals, contract expirations, medical checkups, and certification renewals. Stay ahead of compliance deadlines.",
              "Dashboard shows compliance status across your entire workforce. Instantly identify employees with expiring documents or missing requirements.",
            ]}
            mockup={<ComplianceTrackingMockup />}
            reverse={true}
          />

          {/* Feature 3: Audit Trail & Reports - Mockup Left */}
          <FeatureRow
            title="Audit-ready at all times"
            bullets={[
              "Complete audit trail for every HR action—from onboarding to offboarding. Every change is logged with timestamps, user details, and before/after values.",
              "Generate compliance reports for UAE labor law requirements, WPS records, and internal audits with a single click.",
            ]}
            mockup={<AuditTrailMockup />}
            reverse={false}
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
 * Policy and document management mockup component.
 * Shows policy library and acknowledgment tracking.
 */
function PolicyDocumentMockup() {
  const policies = [
    { name: "Employee Handbook 2024", status: "active", acknowledged: "95%" },
    { name: "Code of Conduct", status: "active", acknowledged: "100%" },
    { name: "Data Privacy Policy", status: "active", acknowledged: "88%" },
    { name: "Remote Work Policy", status: "draft", acknowledged: "-" },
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
          <h4 className="text-xl font-semibold text-zinc-900">Policy Library</h4>
          <button className="flex items-center gap-1 rounded-lg bg-[#703a95] px-3 py-1.5 text-xs font-medium text-white">
            <Upload className="h-3.5 w-3.5" />
            Upload
          </button>
        </div>

        {/* Policy List */}
        <div className="space-y-2">
          {policies.map((policy, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-zinc-100 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-[#703a95]" />
                <div>
                  <div className="text-sm font-medium text-zinc-900">
                    {policy.name}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs ${
                        policy.status === "active"
                          ? "text-green-600"
                          : "text-amber-600"
                      }`}
                    >
                      {policy.status === "active" ? "● Active" : "● Draft"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-zinc-900">
                  {policy.acknowledged}
                </div>
                <div className="text-xs text-zinc-500">acknowledged</div>
              </div>
            </div>
          ))}
        </div>

        {/* Acknowledgment Reminder */}
        <div className="mt-5 rounded-lg bg-amber-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-700">
              Pending Acknowledgments
            </span>
          </div>
          <p className="text-xs text-amber-600">
            12 employees haven&apos;t acknowledged the Data Privacy Policy.
            <button className="ml-1 font-medium underline">Send reminder</button>
          </p>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Shield className="h-4 w-4" />
            <span>4 active policies</span>
          </div>
          <button className="text-xs font-medium text-[#703a95] hover:underline">
            Manage All →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Compliance tracking mockup component.
 * Shows document expiry tracking and compliance status dashboard.
 */
function ComplianceTrackingMockup() {
  const expiringDocs = [
    { employee: "Ahmed Hassan", type: "Visa", expiry: "Feb 15", days: 27 },
    { employee: "Sara Ali", type: "Medical", expiry: "Feb 22", days: 34 },
    { employee: "Omar Khalid", type: "Contract", expiry: "Mar 01", days: 41 },
  ];

  const stats = [
    { label: "Compliant", value: "94%", color: "text-green-600" },
    { label: "Expiring Soon", value: "8", color: "text-amber-600" },
    { label: "Overdue", value: "2", color: "text-red-600" },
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
            Compliance Status
          </h4>
          <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-medium text-green-600">
            94% Compliant
          </span>
        </div>

        {/* Stats */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <div key={index} className="rounded-xl bg-zinc-50 p-3 text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Expiring Documents */}
        <div className="border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Expiring Soon
          </h5>
          <div className="space-y-2">
            {expiringDocs.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100">
                    <Clock className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-900">
                      {doc.employee}
                    </div>
                    <div className="text-xs text-zinc-500">{doc.type}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-amber-600">
                    {doc.expiry}
                  </div>
                  <div className="text-xs text-zinc-500">{doc.days} days</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Calendar className="h-4 w-4" />
            <span>Auto-reminders enabled</span>
          </div>
          <button className="text-xs font-medium text-violet-600 hover:underline">
            View All →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Audit trail mockup component.
 * Shows activity log and compliance reporting.
 */
function AuditTrailMockup() {
  const activities = [
    {
      action: "Contract renewed",
      user: "HR Admin",
      employee: "Ahmed Hassan",
      time: "2 hours ago",
    },
    {
      action: "Policy acknowledged",
      user: "Sara Ali",
      employee: "-",
      time: "4 hours ago",
    },
    {
      action: "Visa updated",
      user: "HR Admin",
      employee: "Omar Khalid",
      time: "Yesterday",
    },
    {
      action: "Medical uploaded",
      user: "Fatima Ahmed",
      employee: "-",
      time: "Yesterday",
    },
  ];

  const reports = [
    { name: "WPS Compliance", status: "ready" },
    { name: "Labor Law Audit", status: "ready" },
    { name: "Document Expiry", status: "ready" },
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
          <h4 className="text-xl font-semibold text-zinc-900">Audit Trail</h4>
          <button className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600">
            Export
          </button>
        </div>

        {/* Activity Log */}
        <div className="mb-5">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Recent Activity
          </h5>
          <div className="space-y-2">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-lg bg-zinc-50 px-3 py-2"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <History className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-zinc-900">
                    <span className="font-medium">{activity.action}</span>
                    {activity.employee !== "-" && (
                      <span className="text-zinc-500">
                        {" "}
                        - {activity.employee}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-zinc-500">
                    by {activity.user} • {activity.time}
                  </div>
                </div>
                <Eye className="h-4 w-4 text-zinc-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Reports */}
        <div className="border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Quick Reports
          </h5>
          <div className="grid grid-cols-3 gap-2">
            {reports.map((report, index) => (
              <button
                key={index}
                className="flex flex-col items-center rounded-lg border border-zinc-200 p-3 hover:bg-zinc-50"
              >
                <BarChart3 className="mb-1 h-5 w-5 text-[#703a95]" />
                <span className="text-xs font-medium text-zinc-700">
                  {report.name}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-green-600">
                  <CheckCircle className="h-3 w-3" />
                  Ready
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <TrendingUp className="h-4 w-4" />
            <span>1,247 actions this month</span>
          </div>
          <button className="text-xs font-medium text-blue-600 hover:underline">
            Full History →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
