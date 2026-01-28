"use client";

import Image from "next/image";
import { Plus, Clock, Users, Sparkles } from "lucide-react";
import { Testimonials } from "./Testimonials";

/**
 * Automation section with scrolling marquee background and centered workflow card.
 * Design inspired by Personio's automation showcase.
 */
export function AutomationSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 md:py-24">
      {/* Top Title */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
          HR that works
          <br />while you sleep.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-500">
          A modern HR platform with workflow automation and AI built in from the ground up.
        </p>
      </div>

      {/* Main Visual Area */}
      <div className="relative mt-16 md:mt-24">
        {/* Scrolling Marquee Background */}
        <div className="absolute inset-0 flex flex-col justify-center gap-3 opacity-60">
          <MarqueeRow direction="left" speed="slow">
            <MarqueeTag>Work Anniversary Notifications</MarqueeTag>
            <MarqueeTag>Position Change Notifications</MarqueeTag>
            <MarqueeTag>Sabbatical Requests</MarqueeTag>
            <MarqueeTag>Attendance Approvals</MarqueeTag>
            <MarqueeTag>Request Enrollment</MarqueeTag>
            <MarqueeTag>Compliance Alerts</MarqueeTag>
          </MarqueeRow>
          <MarqueeRow direction="right" speed="normal">
            <MarqueeTag>Onboarding Emails</MarqueeTag>
            <MarqueeTag>Training Reminders</MarqueeTag>
            <MarqueeTag>Payslip Notifications</MarqueeTag>
            <MarqueeTag>Office Relocation</MarqueeTag>
            <MarqueeTag>Termination Date Notifications</MarqueeTag>
            <MarqueeTag>Position Updates</MarqueeTag>
          </MarqueeRow>
          <MarqueeRow direction="left" speed="fast">
            <MarqueeTag>Document Upload Notifications</MarqueeTag>
            <MarqueeTag>Payslip Notifications</MarqueeTag>
            <MarqueeTag>Onboarding Emails</MarqueeTag>
            <MarqueeTag>Training Reminders</MarqueeTag>
            <MarqueeTag>Position Change</MarqueeTag>
            <MarqueeTag>Visa Expiry Alerts</MarqueeTag>
          </MarqueeRow>
          <MarqueeRow direction="right" speed="slow">
            <MarqueeTag>Birthday Wishes</MarqueeTag>
            <MarqueeTag>Probation Review</MarqueeTag>
            <MarqueeTag>Leave Balance Alerts</MarqueeTag>
            <MarqueeTag>Contract Renewals</MarqueeTag>
            <MarqueeTag>Performance Reviews</MarqueeTag>
            <MarqueeTag>Shift Notifications</MarqueeTag>
          </MarqueeRow>
        </div>

        {/* Gradient Overlay to fade edges */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-transparent to-white" />

        {/* Central Glow Rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[#703a95]/5 to-transparent blur-3xl" />
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[300px] w-[300px] rounded-full border border-[#703a95]/10" />
          <div className="absolute h-[350px] w-[350px] rounded-full border border-[#703a95]/5" />
          <div className="absolute h-[400px] w-[400px] rounded-full border border-[#703a95]/[0.03]" />
        </div>

        {/* Central Workflow Card */}
        <div className="relative z-10 mx-auto flex min-h-[400px] max-w-lg flex-col items-center justify-center px-4">
          {/* Trigger Node */}
          <div className="w-full max-w-xs rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-lg">
            <div className="mb-2 flex items-center gap-1.5 text-xs text-emerald-600">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-emerald-500">
                <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </span>
              Trigger
            </div>
            <h4 className="font-semibold text-zinc-900">Employee asks a question</h4>
            <div className="mt-3 rounded-lg bg-zinc-100 p-2.5">
              <p className="text-xs italic text-zinc-600">"What's our policy on working from home during Ramadan?"</p>
            </div>
          </div>

          {/* Connector Line */}
          <div className="h-5 w-px border-l-2 border-dashed border-zinc-300" />

          {/* AI Node */}
          <div className="w-full max-w-xs rounded-xl border-2 border-violet-300 bg-gradient-to-br from-violet-50 via-purple-50 to-white p-4 shadow-lg">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-violet-600">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-violet-500 to-purple-600">
                <Sparkles className="h-2.5 w-2.5 text-white" />
              </span>
              AI Assistant
            </div>
            <h4 className="font-semibold text-zinc-900">Understand & respond</h4>
            <div className="mt-3 space-y-1.5 text-xs text-zinc-600">
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-violet-400" />
                Understand employee intent
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-violet-400" />
                Search company policies
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-violet-400" />
                Generate personalized answer
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400 [animation-delay:0.2s]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-300 [animation-delay:0.4s]" />
              </div>
              <span className="text-[10px] text-violet-500">Generating response...</span>
            </div>
          </div>

          {/* Connector Line */}
          <div className="h-5 w-px border-l-2 border-dashed border-zinc-300" />

          {/* Action Node */}
          <div className="w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 shadow-lg">
            <div className="mb-2 flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#703a95]">
                <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              Action
            </div>
            <h4 className="font-semibold text-zinc-900">Reply instantly on Slack</h4>
            <div className="mt-3 flex items-center gap-2">
              <Image
                src="/images/logos/slack.svg"
                alt="Slack"
                width={20}
                height={20}
                className="h-5 w-5"
              />
              <span className="text-xs text-zinc-600">Send answer to #ask-hr</span>
            </div>
          </div>

          {/* Connector Line */}
          <div className="h-5 w-px border-l-2 border-dashed border-zinc-300" />

          {/* Add Node Button */}
          <button className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-[#703a95]/30 bg-white text-[#703a95] shadow-lg transition hover:border-[#703a95] hover:bg-[#703a95]/5">
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 mx-auto mt-12 max-w-2xl px-4 text-center md:mt-16">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#703a95]">
          Built-in Automation
        </span>
        <h3 className="mt-2 text-2xl font-bold text-zinc-900 md:text-3xl">
          An HR platform with automation at its core
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-zinc-500">
          RadixHR isn't just another HR tool. It's a platform built with workflow automation and AI, helping your team work smarter from day one.
        </p>
      </div>

      {/* Integration Icons Row */}
      <div className="relative z-10 mx-auto mt-12 max-w-3xl px-4">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-wider text-zinc-400">
          Integrates with your tools
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <IntegrationIcon name="Slack" bg="bg-white">
            <Image
              src="/images/logos/slack.svg"
              alt="Slack"
              width={24}
              height={24}
              className="h-6 w-6"
            />
          </IntegrationIcon>
          <IntegrationIcon name="WhatsApp" bg="bg-[#25D366]">
            <WhatsAppIcon />
          </IntegrationIcon>
          <IntegrationIcon name="Gmail" bg="bg-white">
            <Image
              src="/images/logos/gmail.svg"
              alt="Gmail"
              width={24}
              height={24}
              className="h-6 w-6"
            />
          </IntegrationIcon>
          <IntegrationIcon name="Jira" bg="bg-white">
            <Image
              src="/images/logos/jira.svg"
              alt="Jira"
              width={24}
              height={24}
              className="h-6 w-6"
            />
          </IntegrationIcon>
          <IntegrationIcon name="Teams" bg="bg-white">
            <Image
              src="/images/logos/teams.svg"
              alt="Teams"
              width={24}
              height={24}
              className="h-6 w-6"
            />
          </IntegrationIcon>
          <IntegrationIcon name="Notion" bg="bg-white">
            <Image
              src="/images/logos/notion.svg"
              alt="Notion"
              width={24}
              height={24}
              className="h-6 w-6"
            />
          </IntegrationIcon>
          <span className="rounded-full bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-500">
            +20 more
          </span>
        </div>
      </div>
   <div className="mt-12"><Testimonials /></div>
</section>
  );
}

/**
 * Marquee row component with scrolling animation.
 */
function MarqueeRow({
  children,
  direction = "left",
  speed = "normal",
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
  speed?: "slow" | "normal" | "fast";
}) {
  const speedClass = {
    slow: "animate-marquee-slow",
    normal: "animate-marquee",
    fast: "animate-marquee-fast",
  }[speed];

  const animationClass = direction === "right" ? "animate-marquee-reverse" : speedClass;

  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 gap-3 ${animationClass}`}>
        {children}
        {children}
      </div>
    </div>
  );
}

/**
 * Marquee tag component.
 */
function MarqueeTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
      {children}
    </span>
  );
}

/**
 * Integration icon wrapper.
 */
function IntegrationIcon({ children, name, bg }: { children: React.ReactNode; name: string; bg: string }) {
  return (
    <div className="group flex flex-col items-center gap-1">
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg} shadow-sm transition group-hover:scale-110`}>
        {children}
      </div>
      <span className="text-[10px] text-zinc-400">{name}</span>
    </div>
  );
}


/**
 * WhatsApp icon SVG.
 */
function WhatsAppIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}


