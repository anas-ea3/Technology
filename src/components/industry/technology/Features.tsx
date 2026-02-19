"use client";

import { FeatureRow } from "@/components/industry/FeatureRow";
import Image from "next/image";

// Placeholder mockups - in a real scenario these would be actual components
const SeamlessOnboardingMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-8 border border-blue-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">🚀</div>
      <p className="text-indigo-900 font-medium">Automated Onboarding Flow</p>
      <div className="mt-4 flex gap-2 justify-center">
        <span className="px-3 py-1 bg-white rounded-full text-xs shadow-sm text-green-600">
          Contract Signed
        </span>
        <span className="px-3 py-1 bg-white rounded-full text-xs shadow-sm text-green-600">
          Laptop Ordered
        </span>
      </div>
    </div>
  </div>
);

const GlobalRemoteMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 border border-purple-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">🌍</div>
      <p className="text-purple-900 font-medium">Multi-Currency Payroll</p>
      <div className="mt-4 grid grid-cols-2 gap-2 max-w-[200px] mx-auto">
        <div className="bg-white p-2 rounded shadow-sm text-xs">🇺🇸 USD</div>
        <div className="bg-white p-2 rounded shadow-sm text-xs">🇬🇧 GBP</div>
        <div className="bg-white p-2 rounded shadow-sm text-xs">🇦🇪 AED</div>
        <div className="bg-white p-2 rounded shadow-sm text-xs">🇸🇦 SAR</div>
      </div>
    </div>
  </div>
);

const PerformanceGrowthMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 p-8 border border-amber-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">📈</div>
      <p className="text-amber-900 font-medium">OKR Tracking</p>
      <div className="mt-4 w-full max-w-[200px] mx-auto bg-white rounded-full h-2 overflow-hidden">
        <div className="bg-green-500 h-full w-[75%]"></div>
      </div>
      <p className="mt-2 text-xs text-amber-800">Q3 Goals: 75% Complete</p>
    </div>
  </div>
);

const SmartAutomationMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">⚡</div>
      <p className="text-emerald-900 font-medium">Self-Service Portal</p>
      <button className="mt-4 px-4 py-2 bg-white rounded-lg shadow-sm text-sm text-emerald-700 hover:bg-emerald-50 transition-colors">
        Request Leave
      </button>
    </div>
  </div>
);

const DataAnalyticsMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-8 border border-indigo-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center w-full max-w-[280px]">
      <div className="text-4xl mb-4">📊</div>
      <p className="text-indigo-900 font-medium mb-4">Global Talent Insights</p>

      {/* Mini Dashboard style */}
      <div className="bg-white rounded-lg shadow-sm p-4 text-left space-y-3">
        {/* Chart 1: Salary Benchmarking */}
        <div>
          <div className="flex justify-between text-[10px] text-gray-500 mb-1">
            <span>Salary Benchmark</span>
            <span>+12%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-[70%]"></div>
          </div>
        </div>

        {/* Chart 2: Retention */}
        <div>
          <div className="flex justify-between text-[10px] text-gray-500 mb-1">
            <span>Retention Rate</span>
            <span>98%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-violet-500 w-[95%]"></div>
          </div>
        </div>

        {/* Stat Grid */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="bg-indigo-50 rounded p-2 text-center">
            <span className="block text-xs text-indigo-800 font-bold">24h</span>
            <span className="text-[10px] text-indigo-600">Time to Hire</span>
          </div>
          <div className="bg-violet-50 rounded p-2 text-center">
            <span className="block text-xs text-violet-800 font-bold">
              $40k
            </span>
            <span className="text-[10px] text-violet-600">Savings</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function TechnologyFeatures() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="space-y-32">
          {/* Feature 1 */}
          <FeatureRow
            title="Onboard developers in minutes, not days"
            subtitle="Global Hiring & Compliance"
            bullets={[
              "Generate compliant offer letters, IP assignment agreements, and NDAs automatically for over 150 countries. Our platform ensures local labor law compliance before you even send the offer.",
              "Trigger automated equipment provisioning workflows so laptops arrive before Day 1, fully configured with your security stack.",
              "Integrate with your identity provider (Okta, Google Workspace) to grant instant access to repositories and tools upon signing.",
            ]}
            mockup={
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/stock/onboarding-new.jpg"
                  alt="Onboarding Illustration"
                  fill
                  className="object-cover"
                />
              </div>
            }
            reverse={false}
          />

          {/* Feature 2 */}
          <FeatureRow
            title="Manage distributed teams effortlessly"
            subtitle="Payroll & Benefits"
            bullets={[
              "Hire full-time engineers or contractors globally without setting up local entities. We handle the legal complexity for you.",
              "Run payroll in 50+ currencies with a single click, ensuring taxes and benefits are calculated correctly every time.",
              "Mitigate permanent establishment risk and misclassification liability with our localized employment contracts.",
            ]}
            mockup={
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/stock/global-payroll.jpg"
                  alt="Payroll and Benefits"
                  fill
                  className="object-cover"
                />
              </div>
            }
            reverse={true}
          />

          {/* Feature 3 */}
          <FeatureRow
            title="Retain your top performers"
            subtitle="Performance & Growth"
            bullets={[
              "Replace annual reviews with continuous feedback loops and lightweight check-ins that engineers actually value.",
              "Track OKRs and engineering metrics (DORA) alongside individual growth plans to align technical output with business impact.",
              "Transparently manage compensation bands and equity vesting to ensure fairness and retention.",
            ]}
            mockup={
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/stock/performance.jpg"
                  alt="Remote Culture and Performance"
                  fill
                  className="object-cover"
                />
              </div>
            }
            reverse={false}
          />

          {/* Feature 4 */}
          <FeatureRow
            title="Automate the busywork"
            subtitle="Smart Workflows"
            bullets={[
              "Empower your team with a self-service portal for time-off requests, expense reimbursements, and document retrieval.",
              "Sync seamlessly with Slack and Jira to handle approvals where your team already works, reducing context switching.",
              "Automate visa and immigration workflows for relocating talent, providing real-time status updates.",
            ]}
            mockup={
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/stock/smart-workflow.jpg"
                  alt="Smart Workflows and Automation"
                  fill
                  className="object-cover"
                />
              </div>
            }
            reverse={true}
          />

          {/* Feature 5 */}
          <FeatureRow
            title="Make data-driven people decisions"
            subtitle="Analytics & Reporting"
            bullets={[
              "Real-time dashboards for headcount planning, salary benchmarking, and retention forecasting.",
              "Compare your compensation bands against global market data to stay competitive.",
              "Export custom reports for board meetings and financial audits instantly.",
            ]}
            mockup={
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/stock/analytics-dashboard-final.jpg"
                  alt="Analytics Dashboard"
                  fill
                  className="object-cover"
                />
              </div>
            }
            reverse={false}
          />

          {/* Feature 6 */}
          <FeatureRow
            title="Foster a culture of collaboration"
            subtitle="Team Engagement"
            bullets={[
              "Create a cohesive team environment even when miles apart with our engagement tools.",
              "Facilitate seamless communication and project tracking with integrated collaboration features.",
              "Celebrate milestones and team achievements globally to boost morale and retention.",
            ]}
            mockup={
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/stock/team-engagement-new.jpg"
                  alt="Team Collaboration"
                  fill
                  className="object-cover"
                />
              </div>
            }
            reverse={true}
          />
        </div>
      </div>
    </section>
  );
}
