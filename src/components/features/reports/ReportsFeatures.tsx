"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Sparkles,
  Download,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Clock,
  Send,
  Bot,
} from "lucide-react";

/**
 * Features section for the Reports & Analytics page with alternating layout.
 * Showcases reporting capabilities with product mockup illustrations.
 */
export function ReportsFeatures() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 overflow-hidden">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">
            Features
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            Everything you need for
            <br />
            HR reporting and analytics
          </h2>
        </div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Feature 1: Built-in Reports - Mockup Left */}
          <FeatureRow
            title="Ready-to-use reports"
            bullets={[
              "RadixHR comes with a comprehensive library of built-in reports covering every aspect of HR—headcount, attendance, leave, payroll, compliance, and more. No setup required.",
              "Each report is pre-configured with the most useful filters and groupings. View by department, location, employment type, or custom date ranges with a single click.",
            ]}
            mockup={<BuiltInReportsMockup />}
            reverse={false}
          />

          {/* Feature 2: AI Report Builder - Mockup Right */}
          <FeatureRow
            title="Create reports with AI"
            bullets={[
              "Need a custom report? Just describe what you want in plain English. RadixHR AI understands your request and builds the report automatically—no technical skills needed.",
              "Ask questions like \"Show me overtime hours by department for Q4\" or \"Which employees haven't taken leave in 6 months?\" and get instant, accurate results.",
            ]}
            mockup={<AIReportBuilderMockup />}
            reverse={true}
          />

          {/* Feature 3: Export Options - Mockup Left */}
          <FeatureRow
            title="Export in any format"
            bullets={[
              "Download reports in the format you need—PDF for presentations, Excel for analysis, or CSV for data integration. Each export maintains proper formatting and branding.",
              "Schedule recurring exports to be delivered automatically via email. Keep stakeholders informed with daily, weekly, or monthly report deliveries.",
            ]}
            mockup={<ExportOptionsMockup />}
            reverse={false}
          />

          {/* Feature 4: Analytics Dashboard - Mockup Right */}
          <FeatureRow
            title="Visual analytics dashboard"
            bullets={[
              "Get a bird's-eye view of your workforce with interactive dashboards. Track key metrics like headcount trends, turnover rates, leave patterns, and payroll costs at a glance.",
              "Drill down into any metric to understand the underlying data. Spot trends, identify issues early, and make informed decisions backed by real-time data.",
            ]}
            mockup={<AnalyticsDashboardMockup />}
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
 * Built-in reports mockup component.
 * Shows a list of pre-configured reports organized by category.
 */
function BuiltInReportsMockup() {
  const reportCategories = [
    {
      name: "People",
      icon: Users,
      reports: ["Headcount Summary", "Employee Directory", "Tenure Analysis"],
    },
    {
      name: "Time & Leave",
      icon: Calendar,
      reports: ["Leave Balance", "Attendance Summary", "Overtime Report"],
    },
    {
      name: "Payroll",
      icon: DollarSign,
      reports: ["Payroll Register", "Salary Breakdown", "YTD Earnings"],
    },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">Report Library</h4>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
            25+ Reports
          </span>
        </div>

        {/* Report Categories */}
        <div className="space-y-4">
          {reportCategories.map((category, index) => (
            <div key={index} className="rounded-xl border border-zinc-100 p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#703a95]/10">
                  <category.icon className="h-4 w-4 text-[#703a95]" />
                </div>
                <span className="font-medium text-zinc-900">{category.name}</span>
              </div>
              <div className="space-y-2">
                {category.reports.map((report, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-zinc-400" />
                      <span className="text-zinc-700">{report}</span>
                    </div>
                    <button className="text-xs font-medium text-[#703a95]">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * AI report builder mockup component.
 * Shows the natural language interface for creating custom reports.
 */
function AIReportBuilderMockup() {
  const suggestions = [
    "Overtime by department",
    "Employees on leave today",
    "Salary cost trend",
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
        <div className="mb-5 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#a855f7]">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900">AI Report Builder</h4>
            <p className="text-xs text-zinc-500">Describe what you need</p>
          </div>
        </div>

        {/* Input */}
        <div className="mb-4 rounded-xl border border-[#703a95]/20 bg-[#703a95]/5 p-4">
          <p className="mb-2 text-sm text-zinc-700">
            &quot;Show me overtime hours by department for Q4 2024&quot;
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500">Analyzing request...</span>
            <button className="flex items-center gap-1 rounded-lg bg-[#703a95] px-3 py-1.5 text-xs font-medium text-white">
              <Send className="h-3.5 w-3.5" />
              Generate
            </button>
          </div>
        </div>

        {/* AI Response Preview */}
        <div className="mb-4 rounded-xl border border-zinc-100 bg-zinc-50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <Bot className="h-4 w-4 text-[#703a95]" />
            <span className="text-xs font-medium text-zinc-500">
              Report Generated
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Engineering</span>
              <span className="font-medium text-zinc-900">245 hrs</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Sales</span>
              <span className="font-medium text-zinc-900">128 hrs</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Operations</span>
              <span className="font-medium text-zinc-900">186 hrs</span>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div>
          <span className="mb-2 block text-xs text-zinc-500">Try asking:</span>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <span
                key={index}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600"
              >
                {suggestion}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Export options mockup component.
 * Shows different export formats and scheduled delivery options.
 */
function ExportOptionsMockup() {
  const formats = [
    { name: "PDF", icon: "📄", desc: "Formatted report" },
    { name: "Excel", icon: "📊", desc: "Full data export" },
    { name: "CSV", icon: "📋", desc: "Raw data" },
  ];

  const scheduledReports = [
    { name: "Weekly Attendance", frequency: "Every Monday", recipients: 3 },
    { name: "Monthly Payroll Summary", frequency: "1st of month", recipients: 5 },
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
          <h4 className="text-xl font-semibold text-zinc-900">Export Report</h4>
          <Download className="h-5 w-5 text-zinc-400" />
        </div>

        {/* Format Selection */}
        <div className="mb-5">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Choose Format
          </span>
          <div className="grid grid-cols-3 gap-2">
            {formats.map((format, index) => (
              <button
                key={index}
                className={`rounded-xl border p-3 text-center transition-all ${
                  index === 0
                    ? "border-[#703a95] bg-[#703a95]/5"
                    : "border-zinc-200 hover:border-zinc-300"
                }`}
              >
                <span className="mb-1 block text-2xl">{format.icon}</span>
                <span className="block text-sm font-medium text-zinc-900">
                  {format.name}
                </span>
                <span className="block text-xs text-zinc-500">{format.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scheduled Reports */}
        <div className="border-t border-zinc-100 pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Scheduled Deliveries
            </span>
            <button className="text-xs font-medium text-[#703a95]">+ Add</button>
          </div>
          <div className="space-y-2">
            {scheduledReports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
              >
                <div>
                  <div className="text-sm font-medium text-zinc-900">
                    {report.name}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <Clock className="h-3 w-3" />
                    <span>{report.frequency}</span>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-600">
                  {report.recipients} recipients
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Download Button */}
        <div className="mt-5">
          <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#703a95] py-2.5 text-sm font-medium text-white">
            <Download className="h-4 w-4" />
            Download Now
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Analytics dashboard mockup component.
 * Shows key HR metrics and visualizations.
 */
function AnalyticsDashboardMockup() {
  const metrics = [
    { label: "Total Employees", value: "156", change: "+3", trend: "up" },
    { label: "On Leave Today", value: "8", change: "", trend: "neutral" },
    { label: "Avg. Attendance", value: "94%", change: "+2%", trend: "up" },
    { label: "Monthly Payroll", value: "AED 1.2M", change: "+5%", trend: "up" },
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
          <h4 className="text-xl font-semibold text-zinc-900">HR Dashboard</h4>
          <span className="text-xs text-zinc-500">Last updated: Just now</span>
        </div>

        {/* Metrics Grid */}
        <div className="mb-5 grid grid-cols-2 gap-3">
          {metrics.map((metric, index) => (
            <div key={index} className="rounded-xl bg-zinc-50 p-3">
              <div className="mb-1 text-xs text-zinc-500">{metric.label}</div>
              <div className="flex items-end justify-between">
                <span className="text-xl font-bold text-zinc-900">
                  {metric.value}
                </span>
                {metric.change && (
                  <span
                    className={`text-xs font-medium ${
                      metric.trend === "up"
                        ? "text-emerald-600"
                        : "text-zinc-500"
                    }`}
                  >
                    {metric.change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mini Chart Visualization */}
        <div className="rounded-xl border border-zinc-100 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-900">
              Headcount Trend
            </span>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-zinc-400" />
              <PieChart className="h-4 w-4 text-zinc-400" />
              <TrendingUp className="h-4 w-4 text-[#703a95]" />
            </div>
          </div>
          {/* Simple bar chart visualization */}
          <div className="flex items-end gap-2 h-20">
            {[40, 55, 45, 60, 50, 70, 65, 75, 80, 85, 78, 90].map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t bg-gradient-to-t from-[#703a95] to-[#a855f7]"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-zinc-400">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dec</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 flex gap-2">
          <button className="flex-1 rounded-lg bg-zinc-100 py-2 text-xs font-medium text-zinc-600">
            View Details
          </button>
          <button className="flex-1 rounded-lg bg-[#703a95] py-2 text-xs font-medium text-white">
            Full Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
}
