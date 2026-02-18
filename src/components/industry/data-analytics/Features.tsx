"use client";

import { FeatureRow } from "@/components/industry/FeatureRow";

// Mockups
const GlobalTalentMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 p-8 border border-indigo-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">🌐</div>
      <p className="text-indigo-900 font-medium">Global Data Talent</p>
      <div className="mt-4 flex flex-wrap gap-2 justify-center max-w-[200px]">
        <span className="px-3 py-1 bg-white rounded-full text-xs shadow-sm text-indigo-600">
          Data Scientists
        </span>
        <span className="px-3 py-1 bg-white rounded-full text-xs shadow-sm text-indigo-600">
          ML Engineers
        </span>
        <span className="px-3 py-1 bg-white rounded-full text-xs shadow-sm text-indigo-600">
          Data Analysts
        </span>
      </div>
    </div>
  </div>
);

const SecurityComplianceMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-slate-50 to-gray-50 p-8 border border-slate-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">🔒</div>
      <p className="text-slate-900 font-medium">Enterprise Security</p>
      <div className="mt-4 grid grid-cols-2 gap-2 max-w-[200px] mx-auto">
        <div className="bg-white p-2 rounded shadow-sm text-xs border border-green-200 text-green-700">
          ✓ SOC2 Type II
        </div>
        <div className="bg-white p-2 rounded shadow-sm text-xs border border-green-200 text-green-700">
          ✓ GDPR Ready
        </div>
        <div className="bg-white p-2 rounded shadow-sm text-xs border border-green-200 text-green-700">
          ✓ ISO 27001
        </div>
        <div className="bg-white p-2 rounded shadow-sm text-xs border border-green-200 text-green-700">
          ✓ HIPAA
        </div>
      </div>
    </div>
  </div>
);

const ToolIntegrationMockup = () => (
  <div className="rounded-xl bg-gradient-to-br from-cyan-50 to-sky-50 p-8 border border-cyan-100 shadow-sm min-h-[300px] flex items-center justify-center">
    <div className="text-center">
      <div className="text-4xl mb-4">🛠️</div>
      <p className="text-cyan-900 font-medium">Seamless Integrations</p>
      <div className="mt-4 flex gap-2 justify-center">
        <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-xs font-bold text-gray-500">
          dbt
        </div>
        <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-xs font-bold text-blue-500">
          Snow
        </div>
        <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-xs font-bold text-orange-500">
          AWS
        </div>
      </div>
      <p className="mt-4 text-xs text-cyan-800">Connects with your stack</p>
    </div>
  </div>
);

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="space-y-32">
          {/* Feature 1 */}
          <FeatureRow
            title="Access the top 1% of global data talent"
            subtitle="Global Recruiting"
            bullets={[
              "Tap into emerging tech hubs in LATAM, Eastern Europe, and Asia to find specialized data skills that are scarce locally.",
              "We pre-vet candidates for technical skills (Python, SQL, R) and soft skills, so you only interview the best.",
              "Reduce time-to-hire by 50% with our automated sourcing and scheduling tools.",
            ]}
            mockup={<GlobalTalentMockup />}
            reverse={false}
          />

          {/* Feature 2 */}
          <FeatureRow
            title="Enterprise-grade security & compliance"
            subtitle="Risk Management"
            bullets={[
              "Ensure all remote data workers comply with GDPR, CCPA, and local data residency laws.",
              "Enforce strict device security policies and VPN usage through our automated MDM integration.",
              "Manage access controls and intellectual property rights with ironclad legal agreements tailored to each jurisdiction.",
            ]}
            mockup={<SecurityComplianceMockup />}
            reverse={true}
          />

          {/* Feature 3 */}
          <FeatureRow
            title="Integrate with your modern data stack"
            subtitle="Seamless Operations"
            bullets={[
              "Provision access to Snowflake, Databricks, AWS, and specific data tools automatically upon hiring.",
              "Streamline expense management for cloud certifications, conferences, and specialized software licenses.",
              "Unified billing for all your global data contractors and employees, simplified into one monthly invoice.",
            ]}
            mockup={<ToolIntegrationMockup />}
            reverse={false}
          />
        </div>
      </div>
    </section>
  );
}
