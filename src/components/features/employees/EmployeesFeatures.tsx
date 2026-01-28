"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { User, FileText, Calendar, Briefcase } from "lucide-react";

/**
 * Features section for the Employees page with alternating layout.
 * Showcases employee management capabilities with product mockup illustrations.
 */
export function EmployeesFeatures() {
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
            your employees
          </h2>
        </div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Feature 1: Employee Profiles - Mockup Left */}
          <FeatureRow
            title="Centralized employee profiles"
            bullets={[
              "All employee information in one place—contact details, emergency contacts, employment history, and custom fields organized for quick access.",
              "Track salary changes, designation history, and performance data over time with complete audit trails.",
            ]}
            mockup={<EmployeeDirectoryMockup />}
            reverse={false}
          />

          {/* Feature 2: Document Management - Mockup Right */}
          <FeatureRow
            title="Secure document management"
            bullets={[
              "Store, organize, and share employee documents with role-based access controls. Support for contracts, IDs, certifications, and custom document types.",
              "Built-in e-signature workflows and automatic retention policies ensure compliance and reduce manual work.",
            ]}
            mockup={<DocumentsMockup />}
            reverse={true}
          />

          {/* Feature 3: Onboarding & Offboarding - Mockup Left */}
          <FeatureRow
            title="Automated onboarding workflows"
            bullets={[
              "Create customizable onboarding checklists that automatically assign tasks to HR, IT, and managers when a new employee joins.",
              "Track progress in real-time, send automatic reminders, and ensure every new hire has a smooth first day experience.",
            ]}
            mockup={<OnboardingMockup />}
            reverse={false}
          />

          {/* Feature 4: Organization Structure - Mockup Right */}
          <FeatureRow
            title="Visual organization charts"
            bullets={[
              "See your entire company structure at a glance with interactive org charts. Drill down into departments, teams, and reporting lines.",
              "Automatically updated when employees join, leave, or change roles—no manual maintenance required.",
            ]}
            mockup={<OrgChartMockup />}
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
 * Employee directory mockup component.
 * Shows a table-style view of employees with their details.
 */
function EmployeeDirectoryMockup() {
  const employees = [
    { firstName: "Sarah", lastName: "Ahmed", avatar: "/images/stock/avatars/female-1.jpg", role: "Product Designer", department: "Design", status: "Active" },
    { firstName: "Mohammed", lastName: "Ali", avatar: "/images/stock/avatars/male-1.jpg", role: "Senior Engineer", department: "Engineering", status: "Active" },
    { firstName: "Fatima", lastName: "Hassan", avatar: "/images/stock/avatars/female-2.jpg", role: "HR Manager", department: "People Ops", status: "Active" },
    { firstName: "Omar", lastName: "Khalil", avatar: "/images/stock/avatars/male-2.jpg", role: "Sales Lead", department: "Sales", status: "On Leave" },
  ];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <h4 className="mb-6 text-xl font-semibold text-zinc-900">
          Employee Directory
        </h4>

        {/* Employee List - Mobile: Cards, Desktop: Table */}
        <div className="space-y-3 md:hidden">
          {employees.map((emp, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={emp.avatar}
                    alt={`${emp.firstName} ${emp.lastName}`}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <div className="font-medium text-zinc-900">{emp.firstName} {emp.lastName}</div>
                  <div className="text-xs text-zinc-500">{emp.role}</div>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                  emp.status === "Active"
                    ? "bg-green-50 text-green-600"
                    : "bg-orange-50 text-orange-600"
                }`}
              >
                {emp.status}
              </span>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <table className="hidden w-full md:table">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs font-medium text-zinc-400">
              <th className="pb-3 font-medium">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  Employee
                </div>
              </th>
              <th className="pb-3 font-medium">
                <div className="flex items-center gap-1">
                  <Briefcase className="h-3 w-3" />
                  Role
                </div>
              </th>
              <th className="pb-3 font-medium">Department</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {employees.map((emp, index) => (
              <tr key={index}>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                      <Image
                        src={emp.avatar}
                        alt={`${emp.firstName} ${emp.lastName}`}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div className="leading-tight">
                      <div className="font-medium text-zinc-900">{emp.firstName}</div>
                      <div className="font-medium text-zinc-900">{emp.lastName}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-zinc-600">{emp.role}</td>
                <td className="py-3 text-zinc-600">{emp.department}</td>
                <td className="py-3">
                  <span
                    className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                      emp.status === "Active"
                        ? "bg-green-50 text-green-600"
                        : "bg-orange-50 text-orange-600"
                    }`}
                  >
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

/**
 * Documents mockup component.
 * Shows a file management interface with document list.
 */
function DocumentsMockup() {
  const documents = [
    { name: "Employment Contract", type: "Contract", date: "Jan 15, 2024", signed: true },
    { name: "Passport Copy", type: "ID Document", date: "Jan 12, 2024", signed: false },
    { name: "NDA Agreement", type: "Legal", date: "Jan 10, 2024", signed: true },
    { name: "Offer Letter", type: "Contract", date: "Jan 8, 2024", signed: true },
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
        <h4 className="mb-6 text-xl font-semibold text-zinc-900">
          Employee Documents
        </h4>

        {/* Documents List - Mobile: Cards, Desktop: Table */}
        <div className="space-y-3 md:hidden">
          {documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100">
                  <FileText className="h-4 w-4 text-zinc-500" />
                </div>
                <div>
                  <div className="font-medium text-zinc-900">{doc.name}</div>
                  <div className="text-xs text-zinc-500">{doc.type}</div>
                </div>
              </div>
              {doc.signed ? (
                <span className="shrink-0 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
                  Signed
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500">
                  Pending
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <table className="hidden w-full md:table">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs font-medium text-zinc-400">
              <th className="pb-3 font-medium">
                <div className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  Document
                </div>
              </th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Uploaded
                </div>
              </th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {documents.map((doc, index) => (
              <tr key={index}>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100">
                      <FileText className="h-4 w-4 text-zinc-500" />
                    </div>
                    <span className="font-medium text-zinc-900">{doc.name}</span>
                  </div>
                </td>
                <td className="py-3 text-zinc-600">{doc.type}</td>
                <td className="py-3 text-zinc-500">{doc.date}</td>
                <td className="py-3">
                  {doc.signed ? (
                    <span className="inline-block whitespace-nowrap rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600">
                      Signed
                    </span>
                  ) : (
                    <span className="inline-block whitespace-nowrap rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500">
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

/**
 * Onboarding workflow mockup component.
 * Shows a checklist-style onboarding progress view.
 */
function OnboardingMockup() {
  const tasks = [
    { task: "Complete personal information", assignee: "New Hire", status: "done" },
    { task: "Sign employment contract", assignee: "HR Team", status: "done" },
    { task: "Setup workstation & accounts", assignee: "IT Team", status: "current" },
    { task: "Schedule orientation meeting", assignee: "Manager", status: "pending" },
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
            Onboarding Checklist
          </h4>
          <span className="whitespace-nowrap rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-600">
            50% Complete
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 h-2.5 w-full rounded-full bg-zinc-100">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-green-500 to-emerald-400" />
        </div>

        {/* Task List - Mobile: Cards, Desktop: Table */}
        <div className="space-y-3 md:hidden">
          {tasks.map((item, index) => (
            <div key={index} className="flex items-center gap-3 rounded-lg bg-zinc-50 p-3">
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  item.status === "done"
                    ? "bg-green-500"
                    : item.status === "current"
                    ? "border-2 border-[#703a95] bg-[#703a95]/10"
                    : "border-2 border-zinc-200"
                }`}
              >
                {item.status === "done" && (
                  <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {item.status === "current" && (
                  <div className="h-2 w-2 rounded-full bg-[#703a95]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className={`text-sm font-medium ${item.status === "done" ? "text-zinc-400 line-through" : "text-zinc-900"}`}>
                  {item.task}
                </div>
                <div className="text-xs text-zinc-500">{item.assignee}</div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                  item.status === "done"
                    ? "bg-green-50 text-green-600"
                    : item.status === "current"
                    ? "bg-[#703a95]/10 text-[#703a95]"
                    : "bg-zinc-100 text-zinc-500"
                }`}
              >
                {item.status === "done" ? "Done" : item.status === "current" ? "Active" : "Pending"}
              </span>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <table className="hidden w-full md:table">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs font-medium text-zinc-400">
              <th className="pb-3 font-medium">Task</th>
              <th className="pb-3 font-medium">Assignee</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {tasks.map((item, index) => (
              <tr key={index}>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        item.status === "done"
                          ? "bg-green-500"
                          : item.status === "current"
                          ? "border-2 border-[#703a95] bg-[#703a95]/10"
                          : "border-2 border-zinc-200"
                      }`}
                    >
                      {item.status === "done" && (
                        <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {item.status === "current" && (
                        <div className="h-2 w-2 rounded-full bg-[#703a95]" />
                      )}
                    </div>
                    <span className={`font-medium ${item.status === "done" ? "text-zinc-400 line-through" : "text-zinc-900"}`}>
                      {item.task}
                    </span>
                  </div>
                </td>
                <td className="py-3 text-zinc-600">{item.assignee}</td>
                <td className="py-3">
                  <span
                    className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                      item.status === "done"
                        ? "bg-green-50 text-green-600"
                        : item.status === "current"
                        ? "bg-[#703a95]/10 text-[#703a95]"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {item.status === "done" ? "Completed" : item.status === "current" ? "In Progress" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

/**
 * Organization chart mockup component.
 * Shows a multi-level hierarchical org structure with pravatar avatars.
 */
function OrgChartMockup() {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-sky-50 to-blue-50 p-6 md:p-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-6 shadow-sm"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-zinc-900">
            Organization Chart
          </h4>
          <span className="whitespace-nowrap rounded-full bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-600">
            Company View
          </span>
        </div>

        {/* Multi-level Org Chart */}
        <div className="flex flex-col items-center">
          {/* Level 1: CEO */}
          <OrgNode
            name="Khalid Rahman"
            role="CEO"
            avatar="https://i.pravatar.cc/150?img=68"
            level="ceo"
          />

          {/* Connector to Level 2 */}
          <div className="h-4 w-px bg-zinc-300" />
          <div className="h-px w-40 bg-zinc-300" />

          {/* Level 2: C-Suite */}
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="h-4 w-px bg-zinc-300" />
              <OrgNode
                name="Amira Saleh"
                role="CTO"
                avatar="https://i.pravatar.cc/150?img=47"
                isSelected
              />
              {/* Connector to Level 3 */}
              <div className="h-3 w-px bg-zinc-300" />
              <div className="h-px w-20 bg-zinc-300" />
              {/* Level 3: Directors under CTO */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-px bg-zinc-300" />
                  <OrgNode
                    name="Tariq H."
                    role="Eng Lead"
                    avatar="https://i.pravatar.cc/150?img=53"
                    small
                  />
                  {/* Level 4: Team members */}
                  <div className="mt-2 flex -space-x-2">
                    <MiniOrgAvatar src="https://i.pravatar.cc/150?img=12" />
                    <MiniOrgAvatar src="https://i.pravatar.cc/150?img=24" />
                    <MiniOrgAvatar src="https://i.pravatar.cc/150?img=33" />
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-3 w-px bg-zinc-300" />
                  <OrgNode
                    name="Nadia Y."
                    role="QA Lead"
                    avatar="https://i.pravatar.cc/150?img=44"
                    small
                  />
                  {/* Level 4: Team members */}
                  <div className="mt-2 flex -space-x-2">
                    <MiniOrgAvatar src="https://i.pravatar.cc/150?img=15" />
                    <MiniOrgAvatar src="https://i.pravatar.cc/150?img=28" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="h-4 w-px bg-zinc-300" />
              <OrgNode
                name="Rashid Khan"
                role="CFO"
                avatar="https://i.pravatar.cc/150?img=59"
              />
              {/* Connector to Level 3 */}
              <div className="h-3 w-px bg-zinc-300" />
              {/* Level 3: Director under CFO */}
              <OrgNode
                name="Layla M."
                role="Finance"
                avatar="https://i.pravatar.cc/150?img=41"
                small
              />
              {/* Level 4: Team members */}
              <div className="mt-2 flex -space-x-2">
                <MiniOrgAvatar src="https://i.pravatar.cc/150?img=19" />
                <MiniOrgAvatar src="https://i.pravatar.cc/150?img=36" />
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-4 border-t border-zinc-100 pt-4 text-xs text-zinc-400">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-[#703a95]" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            <span>Executive</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span>Team</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Organization node component for displaying a person in the hierarchy.
 * Supports different sizes and highlight states.
 */
function OrgNode({
  name,
  role,
  avatar,
  level,
  isSelected = false,
  small = false,
}: {
  name: string;
  role: string;
  avatar: string;
  level?: "ceo";
  isSelected?: boolean;
  small?: boolean;
}) {
  const isCeo = level === "ceo";

  return (
    <div
      className={`flex flex-col items-center rounded-xl border px-3 py-2 ${
        isCeo
          ? "border-sky-200 bg-gradient-to-b from-sky-50 to-white shadow-sm"
          : isSelected
          ? "border-[#703a95] bg-[#703a95]/5"
          : "border-zinc-200 bg-white"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatar}
        alt={name}
        className={`rounded-full object-cover ${
          isCeo
            ? "h-11 w-11 ring-2 ring-sky-300"
            : isSelected
            ? "h-9 w-9 ring-2 ring-[#703a95]"
            : small
            ? "h-7 w-7"
            : "h-9 w-9"
        }`}
      />
      <div className={`mt-1.5 text-center ${small ? "max-w-[60px]" : ""}`}>
        <div className={`font-semibold text-zinc-900 ${small ? "text-[10px]" : isCeo ? "text-sm" : "text-xs"}`}>
          {name}
        </div>
        <div className={`text-zinc-500 ${small ? "text-[8px]" : isCeo ? "text-xs" : "text-[10px]"}`}>
          {role}
        </div>
      </div>
    </div>
  );
}

/**
 * Mini avatar for team members in org chart.
 * Shows small circular avatars for bottom-level employees.
 */
function MiniOrgAvatar({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="Team member"
      className="h-6 w-6 rounded-full border-2 border-white object-cover"
    />
  );
}
