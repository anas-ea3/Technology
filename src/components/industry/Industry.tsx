"use client";

import { FeatureRow } from "@/components/features/payroll/FeatureRow";
import {
  SalaryProcessingMockup,
  MultiCompanyMockup,
  ApprovalWorkflowMockup,
  WPSComplianceMockup,
  LoansExpensesMockup,
} from "@/components/features/payroll/mockups";

export default function PayrollFeatures() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-5xl pl-8">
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
        <div className="mx-auto max-w-7xl px-6">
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
      </div>
    </section>
  );
}
