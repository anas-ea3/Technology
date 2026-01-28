"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  Building2,
  Clock,
  FileDown,
  Play,
  Receipt,
  MinusCircle,
  Wallet,
  Banknote,
} from "lucide-react";

/**
 * Features section for the Payroll Management page with alternating layout.
 * Showcases payroll management capabilities with product mockup illustrations.
 */
export function PayrollFeatures() {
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
            payroll and compensation
          </h2>
        </div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Feature 1: Salary Processing - Mockup Left */}
          <FeatureRow
            title="Process salaries in minutes"
            bullets={[
              "Run payroll for your entire organization with a single click. Our system calculates earnings, deductions, overtime, and leave adjustments automatically based on your configured rules.",
              "Support for multiple salary components—fixed earnings, percentage-based allowances, and formula-driven calculations. Handle complex salary structures with ease.",
            ]}
            mockup={<SalaryProcessingMockup />}
            reverse={false}
          />

          {/* Feature 2: Multi-Company & Currency - Mockup Right */}
          <FeatureRow
            title="Manage multiple entities"
            bullets={[
              "Handle payroll for multiple companies, branches, and locations from a single dashboard. Each entity can have its own currency, salary structures, and compliance rules.",
              "Payroll groups let you manage different pay frequencies—monthly for office staff, weekly for contractors. Each group processes independently with its own approval workflow.",
            ]}
            mockup={<MultiCompanyMockup />}
            reverse={true}
          />

          {/* Feature 3: Approval Workflow - Mockup Left */}
          <FeatureRow
            title="Streamlined approvals"
            bullets={[
              "Multi-level approval workflows ensure every payroll run is reviewed before payment. Configure approval chains based on department, amount thresholds, or company policy.",
              "Full audit trail for every payroll action—from calculation to approval to payment. Track who approved what and when, with complete change history.",
            ]}
            mockup={<ApprovalWorkflowMockup />}
            reverse={false}
          />

          {/* Feature 4: Loans, Expenses & Deductions - Mockup Right */}
          <FeatureRow
            title="Loans, expenses and deductions"
            bullets={[
              "Manage employee loans with configurable limits, approval workflows, and automatic recovery schedules. Employees request through self-service, managers approve, and repayments deduct from payroll until fully recovered.",
              "Streamline expense reimbursements and salary holds with full transparency. Track advances, custom deductions, and policy-based withholdings—all flowing seamlessly into your payroll run.",
            ]}
            mockup={<LoansExpensesMockup />}
            reverse={true}
          />

          {/* Feature 5: WPS Compliance & Export - Mockup Left */}
          <FeatureRow
            title="UAE WPS compliant"
            bullets={[
              "Generate WPS-compliant SIF files for the UAE Wage Protection System with a single click. Automatic validation ensures 90% salary rule compliance and 50% deduction limits are met.",
              "Export bank files in multiple formats for seamless salary disbursement. Bilingual payslips in English and Arabic keep your workforce informed.",
            ]}
            mockup={<WPSComplianceMockup />}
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
 * Salary processing mockup component.
 * Shows payroll summary, status, and employee breakdown.
 */
function SalaryProcessingMockup() {
  const employees = [
    { name: "Ahmed H.", basic: "12,000", allow: "3,500", net: "13,200" },
    { name: "Sara A.", basic: "15,000", allow: "4,200", net: "16,500" },
    { name: "Omar K.", basic: "9,000", allow: "2,800", net: "9,800" },
  ];

  const checks = [
    "Attendance Synced",
    "Leave Applied",
    "Overtime Calculated",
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
            January 2024 Payroll
          </h4>
          <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Ready
          </span>
        </div>

        {/* Summary Stats */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-zinc-50 p-3 text-center">
            <div className="text-2xl font-bold text-zinc-900">45</div>
            <div className="text-xs text-zinc-500">Employees</div>
          </div>
          <div className="rounded-xl bg-zinc-50 p-3 text-center">
            <div className="text-lg font-bold text-zinc-900">AED 485K</div>
            <div className="text-xs text-zinc-500">Gross</div>
          </div>
          <div className="rounded-xl bg-zinc-50 p-3 text-center">
            <div className="text-lg font-bold text-emerald-600">AED 412K</div>
            <div className="text-xs text-zinc-500">Net Pay</div>
          </div>
        </div>

        {/* Status Checks */}
        <div className="mb-5 space-y-2">
          {checks.map((check, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-zinc-600"
            >
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>{check}</span>
            </div>
          ))}
        </div>

        {/* Employee Breakdown */}
        <div className="border-t border-zinc-100 pt-4">
          <div className="mb-2 grid grid-cols-4 gap-2 text-xs font-medium text-zinc-400">
            <span>Employee</span>
            <span className="text-right">Basic</span>
            <span className="text-right">Allow</span>
            <span className="text-right">Net</span>
          </div>
          <div className="space-y-2">
            {employees.map((emp, index) => (
              <div
                key={index}
                className="grid grid-cols-4 gap-2 rounded-lg bg-zinc-50 px-3 py-2 text-sm"
              >
                <span className="font-medium text-zinc-700">{emp.name}</span>
                <span className="text-right text-zinc-600">{emp.basic}</span>
                <span className="text-right text-zinc-600">{emp.allow}</span>
                <span className="text-right font-medium text-zinc-900">
                  {emp.net}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Run Payroll Button */}
        <div className="mt-5">
          <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#703a95] py-2.5 text-sm font-medium text-white">
            <Play className="h-4 w-4" />
            Run Payroll
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Multi-company payroll groups mockup component.
 * Shows different payroll groups with frequencies and currencies.
 */
function MultiCompanyMockup() {
  const groups = [
    {
      name: "Head Office - Dubai",
      icon: "building",
      frequency: "Monthly",
      employees: 32,
      currency: "AED",
      nextRun: "Jan 28",
    },
    {
      name: "Abu Dhabi Branch",
      icon: "building",
      frequency: "Monthly",
      employees: 8,
      currency: "AED",
      nextRun: "Jan 28",
    },
    {
      name: "Contractor Pool",
      icon: "worker",
      frequency: "Weekly",
      employees: 5,
      currency: "AED",
      nextRun: "Jan 25",
    },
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
          <h4 className="text-xl font-semibold text-zinc-900">Payroll Groups</h4>
          <button className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-600">
            + Add
          </button>
        </div>

        {/* Groups List */}
        <div className="space-y-3">
          {groups.map((group, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-100 p-4"
            >
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                  {group.icon === "building" ? (
                    <Building2 className="h-5 w-5 text-violet-600" />
                  ) : (
                    <span className="text-lg">👷</span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-zinc-900">{group.name}</div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{group.frequency}</span>
                    <span>•</span>
                    <span>{group.employees} employees</span>
                    <span>•</span>
                    <span>{group.currency}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Clock className="h-3.5 w-3.5" />
                <span>Next run: {group.nextRun}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Summary */}
        <div className="mt-5 flex items-center justify-center gap-4 rounded-lg bg-zinc-50 px-4 py-3 text-sm">
          <span className="text-zinc-600">
            <span className="font-medium text-zinc-900">3</span> Groups
          </span>
          <span className="text-zinc-300">•</span>
          <span className="text-zinc-600">
            <span className="font-medium text-zinc-900">2</span> Currencies
          </span>
          <span className="text-zinc-300">•</span>
          <span className="text-zinc-600">
            <span className="font-medium text-zinc-900">45</span> Total
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Approval workflow mockup component.
 * Shows pending approvals and workflow status.
 */
function ApprovalWorkflowMockup() {
  const pendingApprovals = [
    {
      title: "January 2024 - Head Office",
      submittedBy: "HR Admin",
      amount: "AED 412,500",
      employees: 32,
    },
    {
      title: "Week 4 - Contractors",
      submittedBy: "HR Admin",
      amount: "AED 28,000",
      employees: 5,
    },
  ];

  const steps = ["Draft", "Calculated", "Review", "Paid"];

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

        {/* Workflow Steps */}
        <div className="mb-5 flex flex-wrap items-center justify-center gap-2 rounded-lg bg-zinc-50 px-4 py-3 md:justify-between md:gap-0">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-1 md:gap-2">
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                  index === 2
                    ? "bg-[#703a95] text-white"
                    : index < 2
                      ? "bg-green-100 text-green-600"
                      : "bg-zinc-200 text-zinc-500"
                }`}
              >
                {index < 2 ? "✓" : index + 1}
              </div>
              <span
                className={`text-xs md:text-sm ${
                  index === 2
                    ? "font-medium text-[#703a95]"
                    : "text-zinc-500"
                }`}
              >
                {step}
              </span>
              {index < steps.length - 1 && (
                <div className="mx-1 hidden h-px w-4 bg-zinc-200 md:mx-2 md:block" />
              )}
            </div>
          ))}
        </div>

        {/* Pending Items */}
        <div className="space-y-3">
          {pendingApprovals.map((approval, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-100 p-4"
            >
              <div className="mb-2">
                <div className="font-medium text-zinc-900">{approval.title}</div>
                <div className="text-xs text-zinc-500">
                  Submitted by {approval.submittedBy}
                </div>
              </div>
              <div className="mb-3 flex items-center gap-2 text-sm text-zinc-600">
                <span className="font-medium">{approval.amount}</span>
                <span className="text-zinc-300">•</span>
                <span>{approval.employees} employees</span>
              </div>
              <div className="flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#703a95] py-2 text-xs font-medium text-white">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Approve
                </button>
                <button className="flex-1 rounded-lg bg-zinc-100 py-2 text-xs font-medium text-zinc-600">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="mt-4 border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>Recent: Dec 2023 approved by CFO</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * WPS compliance and export mockup component.
 * Shows validation status, export options, and recent exports.
 */
function WPSComplianceMockup() {
  const validations = [
    { rule: "90% Salary Rule", status: "Passed" },
    { rule: "50% Deduction Limit", status: "Passed" },
    { rule: "Bank Details", status: "45/45 Valid" },
  ];

  const recentExports = [
    { name: "Jan 2024 SIF", action: "Downloaded Jan 28" },
    { name: "Dec 2023 SIF", action: "Submitted to WPS", submitted: true },
  ];

  const banks = ["ENBD", "ADCB", "FAB", "RAK"];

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
          <h4 className="text-xl font-semibold text-zinc-900">WPS Export</h4>
          <span className="rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-600">
            🇦🇪 UAE
          </span>
        </div>

        {/* Validation Status */}
        <div className="mb-5">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Validation Status
          </h5>
          <div className="space-y-2">
            {validations.map((validation, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-zinc-700">{validation.rule}</span>
                </div>
                <span className="text-sm font-medium text-green-600">
                  {validation.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Export Buttons */}
        <div className="mb-5 grid grid-cols-3 gap-2">
          <button className="flex items-center justify-center gap-1 rounded-lg bg-[#703a95] py-2.5 text-xs font-medium text-white">
            <FileDown className="h-3.5 w-3.5" />
            SIF
          </button>
          <button className="rounded-lg bg-zinc-100 py-2.5 text-xs font-medium text-zinc-600">
            Bank CSV
          </button>
          <button className="rounded-lg bg-zinc-100 py-2.5 text-xs font-medium text-zinc-600">
            Payslips
          </button>
        </div>

        {/* Recent Exports */}
        <div className="border-t border-zinc-100 pt-4">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Recent Exports
          </h5>
          <div className="space-y-2">
            {recentExports.map((export_, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-sm"
              >
                <span className="text-zinc-400">📄</span>
                <span className="font-medium text-zinc-700">{export_.name}</span>
                <span className="text-zinc-400">-</span>
                <span className="text-zinc-500">{export_.action}</span>
                {export_.submitted && (
                  <CheckCircle className="h-3.5 w-3.5 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Supported Banks */}
        <div className="mt-4 border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>Supported:</span>
            {banks.map((bank, index) => (
              <span key={index} className="font-medium text-zinc-600">
                {bank}
                {index < banks.length - 1 && " •"}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Loans, expenses, and deductions mockup component.
 * Shows active loans, expense claims, and deduction tracking.
 */
function LoansExpensesMockup() {
  const loans = [
    { employee: "Ahmed H.", amount: "15,000", monthly: "2,500", remaining: "10,000", status: "active" },
    { employee: "Sara A.", amount: "8,000", monthly: "1,000", remaining: "5,000", status: "active" },
  ];

  const expenseClaims = [
    { employee: "Omar K.", type: "Travel", amount: "1,250", status: "approved" },
    { employee: "Fatima M.", type: "Equipment", amount: "850", status: "pending" },
  ];

  const deductions = [
    { name: "Loan Recovery", count: 2, total: "3,500" },
    { name: "Salary Advance", count: 3, total: "4,500" },
    { name: "Insurance", count: 45, total: "13,500" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-rose-50 to-pink-50 p-6 md:p-10">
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
            Loans & Expenses
          </h4>
          <button className="flex items-center gap-1 rounded-lg bg-[#703a95] px-3 py-1.5 text-xs font-medium text-white">
            <Banknote className="h-3.5 w-3.5" />
            New Loan
          </button>
        </div>

        {/* Active Loans */}
        <div className="mb-5">
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Active Loans
          </h5>
          <div className="space-y-2">
            {loans.map((loan, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-[#703a95]/20 bg-[#703a95]/5 px-3 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#703a95]/10">
                    <Banknote className="h-4 w-4 text-[#703a95]" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-900">
                      {loan.employee}
                    </div>
                    <div className="text-xs text-zinc-500">
                      AED {loan.amount} • {loan.monthly}/mo
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-[#703a95]">
                    {loan.remaining}
                  </div>
                  <div className="text-xs text-zinc-500">remaining</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Claims */}
        <div className="mb-5 border-t border-zinc-100 pt-4">
          <div className="mb-3 flex items-center justify-between">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Expense Claims
            </h5>
            <button className="flex items-center gap-1 text-xs font-medium text-rose-600">
              <Receipt className="h-3.5 w-3.5" />
              New
            </button>
          </div>
          <div className="space-y-2">
            {expenseClaims.map((claim, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-zinc-400" />
                  <span className="text-sm text-zinc-700">{claim.employee}</span>
                  <span className="text-xs text-zinc-400">• {claim.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-900">
                    AED {claim.amount}
                  </span>
                  {claim.status === "approved" ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <Clock className="h-4 w-4 text-amber-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deductions Summary */}
        <div className="border-t border-zinc-100 pt-4">
          <div className="mb-3 flex items-center gap-2">
            <MinusCircle className="h-4 w-4 text-zinc-400" />
            <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Monthly Deductions
            </h5>
          </div>
          <div className="space-y-1.5">
            {deductions.map((deduction, index) => (
              <div
                key={index}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="text-zinc-600">{deduction.name}</span>
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-500">
                    {deduction.count}
                  </span>
                </div>
                <span className="font-medium text-zinc-900">
                  AED {deduction.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="text-xs text-zinc-500">
            <span className="font-medium text-zinc-900">AED 21,500</span> total
            this month
          </div>
          <button className="text-xs font-medium text-[#703a95] hover:underline">
            View All →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
