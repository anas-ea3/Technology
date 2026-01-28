"use client";

import Image from "next/image";
import {
  Users,
  Clock,
  Calendar,
  TrendingUp,
  CheckCircle,
  Bell,
  FileText,
  BarChart3,
} from "lucide-react";

/**
 * Hero Banner with RadixHR dashboard mockup on gradient background.
 * Showcases the main product interface with HR-specific features.
 */
export function HeroBanner() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fdf4ff] to-[#fce7f3]" />

      <div className="relative mx-auto max-w-5xl px-4 pb-8 pt-4 md:pb-12 md:pt-8">
        {/* Floating App Screenshot */}
        <div className="relative mx-auto overflow-hidden rounded-2xl bg-white shadow-[0_25px_100px_-12px_rgba(112,58,149,0.25)] ring-1 ring-zinc-200/50 md:rounded-3xl">
          {/* App Content */}
          <div className="flex min-h-[420px] md:min-h-[520px]">
            {/* Sidebar */}
            <div className="hidden w-16 shrink-0 flex-col bg-gradient-to-b from-[#703a95] to-[#532b6e] md:flex">
              {/* Logo */}
              <div className="flex h-14 items-center justify-center border-b border-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                  <span className="text-sm font-bold text-white">R</span>
                </div>
              </div>

              {/* Nav Items */}
              <div className="flex flex-1 flex-col items-center gap-1 py-4">
                <NavIcon icon={<BarChart3 className="h-5 w-5" />} active />
                <NavIcon icon={<Users className="h-5 w-5" />} />
                <NavIcon icon={<Clock className="h-5 w-5" />} />
                <NavIcon icon={<Calendar className="h-5 w-5" />} />
                <NavIcon icon={<FileText className="h-5 w-5" />} />
                <div className="my-2 h-px w-8 bg-white/20" />
                <NavIcon icon={<Bell className="h-5 w-5" />} badge={3} />
              </div>

              {/* User Avatar */}
              <div className="flex items-center justify-center pb-4">
                <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white/30">
                  <Image
                    src="/images/stock/avatars/female-1.jpg"
                    alt="User"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-hidden bg-[#fafafa] p-4 md:p-6">
              {/* Top Bar */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-800 md:text-xl">
                    Good morning, Sarah
                  </h2>
                  <p className="text-xs text-zinc-500">
                    Here&apos;s what&apos;s happening with your team today
                  </p>
                </div>
                <div className="hidden items-center gap-2 md:flex">
                  <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 shadow-sm ring-1 ring-zinc-200">
                    Jan 19, 2025
                  </span>
                </div>
              </div>

              {/* Stats Row */}
              <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                <StatCard
                  icon={<Users className="h-4 w-4" />}
                  label="Total Employees"
                  value="156"
                  change="+12"
                  positive
                />
                <StatCard
                  icon={<Clock className="h-4 w-4" />}
                  label="Present Today"
                  value="142"
                  change="91%"
                  positive
                />
                <StatCard
                  icon={<Calendar className="h-4 w-4" />}
                  label="On Leave"
                  value="8"
                  change="5%"
                />
                <StatCard
                  icon={<FileText className="h-4 w-4" />}
                  label="Pending Requests"
                  value="14"
                  change="4 urgent"
                  urgent
                />
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* Attendance Overview */}
                <div className="col-span-1 rounded-xl bg-white px-4 pt-4 pb-3 shadow-sm ring-1 ring-zinc-100 md:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-800">
                      Attendance Overview
                    </h3>
                    <span className="text-xs text-zinc-400">This week</span>
                  </div>
                  {/* Chart */}
                  <div className="flex h-28 items-end justify-between gap-2">
                    {[
                      { day: "Mon", value: 95 },
                      { day: "Tue", value: 92 },
                      { day: "Wed", value: 88 },
                      { day: "Thu", value: 94 },
                      { day: "Fri", value: 90 },
                    ].map((item) => (
                      <div key={item.day} className="flex flex-1 flex-col items-center gap-1">
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-[#703a95] to-[#a855f7]"
                          style={{ height: `${Math.round((item.value / 100) * 96)}px` }}
                        />
                        <span className="text-[10px] text-zinc-400">{item.day}</span>
                      </div>
                    ))}
                  </div>
                  {/* Legend */}
                  <div className="mt-4 flex items-center gap-4 border-t border-zinc-100 pt-3">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-[#703a95]" />
                      <span className="text-[10px] text-zinc-500">Present</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="text-[10px] text-zinc-500">Late</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="text-[10px] text-zinc-500">Absent</span>
                    </div>
                  </div>

                  {/* Today's Snapshot */}
                  <div className="mt-4 grid grid-cols-3 gap-3 border-t border-zinc-100 pt-4">
                    <div className="rounded-lg bg-emerald-50 p-3 text-center">
                      <div className="text-lg font-bold text-emerald-600">142</div>
                      <div className="text-[10px] text-emerald-600/70">Present</div>
                    </div>
                    <div className="rounded-lg bg-amber-50 p-3 text-center">
                      <div className="text-lg font-bold text-amber-600">6</div>
                      <div className="text-[10px] text-amber-600/70">Late</div>
                    </div>
                    <div className="rounded-lg bg-red-50 p-3 text-center">
                      <div className="text-lg font-bold text-red-500">8</div>
                      <div className="text-[10px] text-red-500/70">Absent</div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="col-span-1 space-y-4">
                  {/* Pending Approvals */}
                  <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-100">
                    <h3 className="mb-3 text-sm font-semibold text-zinc-800">
                      Pending Approvals
                    </h3>
                    <div className="space-y-2">
                      <ApprovalItem
                        name="Ahmed Hassan"
                        type="Leave Request"
                        days="3 days"
                      />
                      <ApprovalItem
                        name="Sara Ali"
                        type="Expense Claim"
                        days="AED 450"
                      />
                      <ApprovalItem
                        name="Omar Khalid"
                        type="Overtime"
                        days="4 hrs"
                      />
                    </div>
                  </div>

                  {/* Upcoming */}
                  <div className="rounded-xl bg-gradient-to-br from-[#703a95] to-[#532b6e] p-4 text-white">
                    <h3 className="mb-3 text-sm font-semibold">
                      Upcoming
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar className="h-3.5 w-3.5 text-white/70" />
                        <span className="text-white/90">Payroll Run</span>
                        <span className="ml-auto text-white/60">Jan 25</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Users className="h-3.5 w-3.5 text-white/70" />
                        <span className="text-white/90">3 Visa Expiring</span>
                        <span className="ml-auto text-white/60">Feb 1</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="col-span-1 rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-100 md:col-span-3">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-800">
                      Recent Activity
                    </h3>
                    <span className="text-xs text-[#703a95]">View all</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <ActivityPill
                      avatar="/images/stock/avatars/male-1.jpg"
                      text="Mohammed clocked in"
                      time="2m ago"
                    />
                    <ActivityPill
                      avatar="/images/stock/avatars/female-2.jpg"
                      text="Fatima submitted leave"
                      time="15m ago"
                    />
                    <ActivityPill
                      avatar="/images/stock/avatars/male-2.jpg"
                      text="Payroll approved"
                      time="1h ago"
                      isSystem
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Sidebar navigation icon component.
 */
function NavIcon({
  icon,
  active,
  badge,
}: {
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
}) {
  return (
    <div className="relative">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
          active
            ? "bg-white/20 text-white"
            : "text-white/60 hover:bg-white/10 hover:text-white/80"
        }`}
      >
        {icon}
      </div>
      {badge && (
        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
          {badge}
        </span>
      )}
    </div>
  );
}

/**
 * Statistics card component for the dashboard.
 */
function StatCard({
  icon,
  label,
  value,
  change,
  positive,
  urgent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  positive?: boolean;
  urgent?: boolean;
}) {
  return (
    <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-zinc-100">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#703a95]/10 text-[#703a95]">
          {icon}
        </div>
        <span className="text-[10px] text-zinc-500">{label}</span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-xl font-bold text-zinc-900">{value}</span>
        <span
          className={`text-[10px] font-medium ${
            urgent
              ? "text-amber-500"
              : positive
                ? "text-emerald-500"
                : "text-zinc-400"
          }`}
        >
          {positive && !urgent && <TrendingUp className="mr-0.5 inline h-3 w-3" />}
          {change}
        </span>
      </div>
    </div>
  );
}

/**
 * Approval item component for pending requests.
 */
function ApprovalItem({
  name,
  type,
  days,
}: {
  name: string;
  type: string;
  days: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2">
      <div>
        <div className="text-xs font-medium text-zinc-800">{name}</div>
        <div className="text-[10px] text-zinc-500">{type}</div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-medium text-[#703a95]">{days}</span>
        <CheckCircle className="h-4 w-4 text-emerald-500" />
      </div>
    </div>
  );
}

/**
 * Activity pill component for recent activity feed.
 */
function ActivityPill({
  avatar,
  text,
  time,
  isSystem,
}: {
  avatar: string;
  text: string;
  time: string;
  isSystem?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-zinc-50 py-1.5 pl-1.5 pr-3">
      {isSystem ? (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#703a95]">
          <CheckCircle className="h-3 w-3 text-white" />
        </div>
      ) : (
        <div className="relative h-6 w-6 overflow-hidden rounded-full">
          <Image src={avatar} alt="" fill className="object-cover" />
        </div>
      )}
      <span className="text-xs text-zinc-700">{text}</span>
      <span className="text-[10px] text-zinc-400">{time}</span>
    </div>
  );
}
