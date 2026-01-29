"use client";

import { useState } from "react";
import { Footer, Navbar } from "@/components/layout";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo";
import { GratuityFAQ, gratuityFaqItems } from "@/components/tools/GratuityFAQ";
import { Calculator } from "lucide-react";

interface GratuityResult {
  amount: number;
  tenure: {
    years: number;
    months: number;
    days: number;
    totalDays: number;
  };
  eligible: boolean;
  capped: boolean;
  warning: string | null;
  serviceYears: number;
  dailyWage: number;
  remainingToEligibility?: {
    months: number;
    days: number;
  };
}

interface FormErrors {
  basicSalary?: string;
  firstWorkingDay?: string;
  lastWorkingDay?: string;
  reasonForExit?: string;
}

/**
 * UAE Gratuity calculation function based on years of service.
 * Calculates end-of-service benefits according to UAE Labour Law
 * Federal Decree-Law No. 33 of 2021.
 *
 * Includes pro-rata calculation for partial years after completing 1 full year.
 *
 * @param salary - Monthly basic salary in AED
 * @param serviceInYears - Total years of service including partial years
 * @returns Object with gratuity amount, capped status, and other details
 */
function calculateGratuity(
  salary: number,
  serviceInYears: number
): { amount: number; capped: boolean; dailyWage: number } {
  // Calculate daily wage: Basic Salary ÷ 30
  const dailyWage = salary / 30;

  // Note: Eligibility check (minimum 365 days) is done in handleCalculate
  // This function assumes the employee is eligible and calculates the gratuity

  let gratuity = 0;

  if (serviceInYears <= 5) {
    // First 5 years: 21 days of basic salary per year
    gratuity = serviceInYears * 21 * dailyWage;
  } else {
    // First 5 years: 21 days per year
    const first5Years = 5 * 21 * dailyWage;
    // Beyond 5 years: 30 days per year
    const beyondYears = (serviceInYears - 5) * 30 * dailyWage;
    gratuity = first5Years + beyondYears;
  }

  // Apply statutory cap: maximum 2 years of basic salary (24 × monthly salary)
  const maxGratuity = salary * 24;
  const capped = gratuity > maxGratuity;

  return {
    amount: Math.min(gratuity, maxGratuity),
    capped,
    dailyWage,
  };
}

/**
 * Format number as AED currency with 2 decimal places.
 *
 * @param amount - Number to format as currency
 * @returns Formatted currency string in AED
 */
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculate tenure in years, months, and days between two dates.
 *
 * @param firstDay - First working day
 * @param lastDay - Last working day
 * @returns Tenure object with years, months, days, total days, and totalYears (decimal)
 */
function calculateTenure(firstDay: Date, lastDay: Date): {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalYears: number;
} {
  // Calculate total days
  const timeDiff = lastDay.getTime() - firstDay.getTime();
  const totalDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

  // Calculate total years as decimal (for pro-rata calculation)
  // Using 365.25 to account for leap years
  const totalYears = totalDays / 365.25;

  // Calculate years, months, days
  let years = lastDay.getFullYear() - firstDay.getFullYear();
  let months = lastDay.getMonth() - firstDay.getMonth();
  let days = lastDay.getDate() - firstDay.getDate();

  // Adjust for negative days
  if (days < 0) {
    months--;
    const prevMonth = new Date(lastDay.getFullYear(), lastDay.getMonth(), 0);
    days += prevMonth.getDate();
  }

  // Adjust for negative months
  if (months < 0) {
    years--;
    months += 12;
  }

  // Ensure no negative values
  if (totalDays < 0) {
    return { years: 0, months: 0, days: 0, totalDays: 0, totalYears: 0 };
  }

  return { years, months, days, totalDays, totalYears };
}

/**
 * Format tenure for display.
 *
 * @param tenure - Tenure object with years, months, days
 * @returns Formatted string like "4 years, 0 months, and 0 days"
 */
function formatTenure(tenure: {
  years: number;
  months: number;
  days: number;
}): string {
  const parts: string[] = [];

  if (tenure.years > 0) {
    parts.push(`${tenure.years} year${tenure.years !== 1 ? "s" : ""}`);
  }

  if (tenure.months > 0) {
    parts.push(`${tenure.months} month${tenure.months !== 1 ? "s" : ""}`);
  }

  if (tenure.days > 0 || parts.length === 0) {
    parts.push(`${tenure.days} day${tenure.days !== 1 ? "s" : ""}`);
  }

  if (parts.length === 1) {
    return parts[0];
  } else if (parts.length === 2) {
    return `${parts[0]} and ${parts[1]}`;
  } else {
    return `${parts[0]}, ${parts[1]}, and ${parts[2]}`;
  }
}

/**
 * Gratuity Calculator page component.
 * Features date-based inputs with manual calculation and comprehensive SEO content.
 */
export default function GratuityCalculatorPage() {
  const [basicSalary, setBasicSalary] = useState("");
  const [firstWorkingDay, setFirstWorkingDay] = useState<Date | undefined>();
  const [lastWorkingDay, setLastWorkingDay] = useState<Date | undefined>();
  const [reasonForExit, setReasonForExit] = useState("");
  const [gratuityResult, setGratuityResult] = useState<GratuityResult | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Validate form inputs before calculation.
   *
   * @returns True if form is valid, false otherwise
   */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate basic salary
    const salary = Number(basicSalary);
    if (!basicSalary || isNaN(salary) || salary <= 0) {
      newErrors.basicSalary = "Please enter a valid salary";
    }

    // Validate first working day
    if (!firstWorkingDay) {
      newErrors.firstWorkingDay = "Please select first working day";
    }

    // Validate last working day
    if (!lastWorkingDay) {
      newErrors.lastWorkingDay = "Please select last working day";
    } else if (firstWorkingDay && lastWorkingDay <= firstWorkingDay) {
      newErrors.lastWorkingDay = "Last working day must be after first working day";
    }

    // Validate reason for exit
    if (!reasonForExit) {
      newErrors.reasonForExit = "Please select reason for exit";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle calculate button click.
   */
  const handleCalculate = (): void => {
    if (!validateForm()) {
      return;
    }

    if (!firstWorkingDay || !lastWorkingDay) {
      return;
    }

    const salary = Number(basicSalary);
    const tenure = calculateTenure(firstWorkingDay, lastWorkingDay);

    // Use total years including partial years for pro-rata calculation
    const serviceInYears = tenure.totalYears;

    // Check if eligible (minimum 365 days / 1 year of service)
    // Using 365 days for eligibility check (not 365.25) to handle exact year boundaries
    if (tenure.totalDays < 365) {
      // Calculate remaining time to eligibility
      const remainingDays = 365 - tenure.totalDays;
      const remainingMonths = Math.floor(remainingDays / 30);
      const remainingDaysAfterMonths = remainingDays % 30;

      setGratuityResult({
        amount: 0,
        tenure,
        eligible: false,
        capped: false,
        warning: null,
        serviceYears: serviceInYears,
        dailyWage: salary / 30,
        remainingToEligibility: {
          months: remainingMonths,
          days: remainingDaysAfterMonths,
        },
      });
      return;
    }

    const { amount, capped, dailyWage } = calculateGratuity(salary, serviceInYears);

    // Check for Article 44 warning
    let warning: string | null = null;
    if (reasonForExit === "article44") {
      warning =
        "Termination under Article 44 (gross misconduct) may affect your gratuity entitlement. The employer must prove misconduct, and final determination may require a court ruling.";
    }

    setGratuityResult({
      amount,
      tenure,
      eligible: true,
      capped,
      warning,
      serviceYears: serviceInYears,
      dailyWage,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Schema */}
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Gratuity Calculator", url: "/gratuity-calculator" },
        ]}
      />
      <FAQSchema items={gratuityFaqItems} />

      <Navbar />

      <main>
        {/* Hero Section - Calculator */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdf4ff] to-white pt-24 pb-8 sm:pt-28 sm:pb-10 md:pt-32 md:pb-12 lg:pt-36 lg:pb-14">
          {/* Background decorations */}
          <div className="pointer-events-none absolute inset-0">
            {/* Gradient blob */}
            <div className="absolute left-1/2 top-20 h-96 w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#703a95]/20 via-[#ec4899]/15 to-[#8b5cf6]/20 blur-3xl" />
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `
                  linear-gradient(#703a95 1px, transparent 1px),
                  linear-gradient(90deg, #703a95 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
            {/* Page Title */}
            <div className="mb-6 px-2 text-center sm:mb-8 sm:px-0 md:mb-10 lg:mb-12">
              {/* Badge */}
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#703a95]/20 bg-[#703a95]/5 px-4 py-1.5 text-sm font-medium text-[#703a95]">
                <Calculator className="h-4 w-4" />
                Free Calculator
              </span>

              <h1 className="mb-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl lg:text-6xl">
                Gratuity Calculator{" "}
                <span className="bg-gradient-to-r from-[#703a95] to-[#ec4899] bg-clip-text text-transparent">
                  UAE
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-base text-zinc-600 sm:text-lg">
                Calculate your end-of-service benefits as per UAE Labour Law
                instantly. Enter your salary, employment dates, and reason for exit below.
              </p>
            </div>

            {/* Calculator Card */}
            <div className="mx-auto max-w-3xl">
              <div className="rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-xl sm:rounded-3xl sm:p-8 md:p-12">
                {/* Form Grid */}
                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-8">
                  {/* Last drawn basic salary */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-900">
                      Last drawn basic salary
                    </label>
                    <div className="flex h-11 w-full items-center rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 focus-within:border-[#703a95] focus-within:ring-2 focus-within:ring-[#703a95]/20">
                      <input
                        type="number"
                        min="0"
                        step="100"
                        value={basicSalary}
                        onChange={(e) => {
                          setBasicSalary(e.target.value);
                          if (errors.basicSalary) {
                            setErrors({ ...errors, basicSalary: undefined });
                          }
                        }}
                        className="w-full bg-transparent text-right text-sm font-bold text-zinc-900 focus:outline-none"
                        placeholder="0"
                        aria-label="Last drawn basic salary in AED"
                      />
                      <span className="ml-2 text-sm font-medium text-zinc-500">AED</span>
                    </div>
                    {errors.basicSalary && (
                      <p className="mt-1 text-xs text-red-500">{errors.basicSalary}</p>
                    )}
                  </div>

                  {/* First working day */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-900">
                      First working day
                    </label>
                    <input
                      type="date"
                      value={firstWorkingDay ? firstWorkingDay.toISOString().split('T')[0] : ''}
                      onChange={(e) => {
                        if (e.target.value) {
                          const date = new Date(e.target.value);
                          setFirstWorkingDay(date);
                        } else {
                          setFirstWorkingDay(undefined);
                        }
                        if (errors.firstWorkingDay) {
                          setErrors({ ...errors, firstWorkingDay: undefined });
                        }
                      }}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-900 focus:border-[#703a95] focus:outline-none focus:ring-2 focus:ring-[#703a95]/20"
                      aria-label="First working day"
                    />
                    {errors.firstWorkingDay && (
                      <p className="mt-1 text-xs text-red-500">{errors.firstWorkingDay}</p>
                    )}
                  </div>

                  {/* Last working day */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-900">
                      Last working day
                    </label>
                    <input
                      type="date"
                      value={lastWorkingDay ? lastWorkingDay.toISOString().split('T')[0] : ''}
                      onChange={(e) => {
                        if (e.target.value) {
                          const date = new Date(e.target.value);
                          setLastWorkingDay(date);
                        } else {
                          setLastWorkingDay(undefined);
                        }
                        if (errors.lastWorkingDay) {
                          setErrors({ ...errors, lastWorkingDay: undefined });
                        }
                      }}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-900 focus:border-[#703a95] focus:outline-none focus:ring-2 focus:ring-[#703a95]/20"
                      aria-label="Last working day"
                    />
                    {errors.lastWorkingDay && (
                      <p className="mt-1 text-xs text-red-500">{errors.lastWorkingDay}</p>
                    )}
                  </div>

                  {/* Reason for exit */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-900">
                      Reason for exit
                    </label>
                    <select
                      value={reasonForExit}
                      onChange={(e) => {
                        setReasonForExit(e.target.value);
                        if (errors.reasonForExit) {
                          setErrors({ ...errors, reasonForExit: undefined });
                        }
                      }}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-900 focus:border-[#703a95] focus:outline-none focus:ring-2 focus:ring-[#703a95]/20"
                      aria-label="Reason for exit"
                    >
                      <option value="">Select reason</option>
                      <option value="resignation">Resignation</option>
                      <option value="termination">Termination by Employer</option>
                      <option value="end-of-contract">Contract Completion / End of Contract</option>
                      <option value="mutual-agreement">Mutual Agreement</option>
                      <option value="article44">Termination for Gross Misconduct (Article 44)</option>
                    </select>
                    {errors.reasonForExit && (
                      <p className="mt-1 text-xs text-red-500">{errors.reasonForExit}</p>
                    )}
                  </div>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={handleCalculate}
                  className="mt-6 mb-6 h-12 w-full rounded-xl bg-gradient-to-r from-[#703a95] to-[#532b6e] font-semibold text-white shadow-sm transition-all hover:shadow-md hover:shadow-[#703a95]/20"
                >
                  Calculate gratuity
                </button>

                {/* Result Section */}
                <div
                  className={`rounded-2xl border-2 border-dashed p-5 text-center sm:p-6 md:p-8 ${
                    gratuityResult && !gratuityResult.eligible
                      ? "border-zinc-300 bg-zinc-50"
                      : gratuityResult?.warning
                        ? "border-amber-400 bg-amber-50"
                        : "border-[#703a95]/30 bg-gradient-to-br from-[#fdf4ff] to-white"
                  }`}
                >
                  {/* State 1 & 2: Eligible - Show Amount (with optional cap notice) */}
                  {(!gratuityResult || (gratuityResult.eligible && !gratuityResult.warning)) && (
                    <>
                      <p className="mb-1.5 text-xs font-medium text-zinc-500 sm:mb-2 sm:text-sm">
                        Total Gratuity Payable
                      </p>
                      <p className="mb-1.5 break-words text-2xl font-bold text-[#703a95] sm:mb-2 sm:text-3xl md:text-4xl lg:text-5xl">
                        {formatCurrency(gratuityResult?.amount ?? 0)}
                      </p>
                      {gratuityResult && (
                        <>
                          <p className="text-xs text-zinc-500 sm:text-sm">
                            Based on {formatTenure(gratuityResult.tenure)} of service
                          </p>
                          {gratuityResult.capped && (
                            <p className="mt-2 text-xs font-medium text-amber-600">
                              Maximum cap of 2 years&apos; salary applied
                            </p>
                          )}
                        </>
                      )}
                    </>
                  )}

                  {/* State 3: Article 44 - Show Amount with Warning */}
                  {gratuityResult?.eligible && gratuityResult.warning && (
                    <>
                      <p className="mb-1.5 text-xs font-medium text-amber-700 sm:mb-2 sm:text-sm">
                        Estimated Gratuity
                      </p>
                      <p className="mb-1.5 break-words text-2xl font-bold text-amber-600 sm:mb-2 sm:text-3xl md:text-4xl lg:text-5xl">
                        {formatCurrency(gratuityResult.amount)}
                      </p>
                      <p className="text-xs text-zinc-500 sm:text-sm">
                        Based on {formatTenure(gratuityResult.tenure)} of service
                      </p>
                      {gratuityResult.capped && (
                        <p className="mt-2 text-xs font-medium text-amber-600">
                          Maximum cap of 2 years&apos; salary applied
                        </p>
                      )}
                      <div className="mt-4 rounded-xl bg-amber-100 p-3 text-left">
                        <p className="text-xs leading-relaxed text-amber-800">
                          <span className="font-bold">Warning:</span> {gratuityResult.warning}
                        </p>
                      </div>
                    </>
                  )}

                  {/* State 4: Not Eligible - Less Than 1 Year */}
                  {gratuityResult && !gratuityResult.eligible && (
                    <>
                      <p className="mb-1.5 text-xs font-semibold text-zinc-500 sm:mb-2 sm:text-sm">
                        Not Eligible for Gratuity
                      </p>
                      <p className="mb-3 text-lg font-bold text-zinc-400 sm:text-xl md:text-2xl">
                        —
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-500 sm:text-sm">
                        You must complete at least 1 year of continuous service to be entitled to
                        end-of-service gratuity.
                      </p>
                      <div className="mt-4 rounded-xl bg-zinc-100 p-3">
                        <p className="text-xs text-zinc-600">
                          <span className="font-semibold">Your service period:</span>{" "}
                          {formatTenure(gratuityResult.tenure)}
                        </p>
                        {gratuityResult.remainingToEligibility && (
                          <p className="mt-1 text-xs text-zinc-600">
                            <span className="font-semibold">Remaining:</span>{" "}
                            {gratuityResult.remainingToEligibility.months > 0 &&
                              `${gratuityResult.remainingToEligibility.months} month${gratuityResult.remainingToEligibility.months !== 1 ? "s" : ""}`}
                            {gratuityResult.remainingToEligibility.months > 0 &&
                              gratuityResult.remainingToEligibility.days > 0 &&
                              ", "}
                            {gratuityResult.remainingToEligibility.days > 0 &&
                              `${gratuityResult.remainingToEligibility.days} day${gratuityResult.remainingToEligibility.days !== 1 ? "s" : ""}`}{" "}
                            to eligibility
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Disclaimer */}
                <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-center">
                  <p className="mb-1.5 text-[10px] font-semibold text-zinc-700">
                    Disclaimer
                  </p>
                  <p className="text-[10px] leading-snug text-zinc-500">
                    Estimates based on UAE Labour Law (Federal Decree-Law No. 33 of 2021, Article
                    51). Calculated on basic salary only — excludes allowances, housing, transport,
                    and bonuses. Unpaid leave is excluded from service calculations. Applies to UAE
                    private sector only (excludes DIFC &amp; ADGM). Actual amounts may vary based on
                    your employment contract. For official matters, consult MOHRE or a legal
                    professional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Facts Section - Featured Snippet Optimized */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 text-center sm:mb-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#703a95]">
                Quick Reference
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                UAE Gratuity Quick Facts
              </h2>
            </div>
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-2 text-2xl font-bold text-[#703a95] sm:text-3xl">
                  1 Year
                </div>
                <p className="text-sm text-zinc-600">
                  Minimum service required for gratuity eligibility
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-2 text-2xl font-bold text-[#703a95] sm:text-3xl">14 Days</div>
                <p className="text-sm text-zinc-600">
                  Employer must pay gratuity within this timeline
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-2 text-2xl font-bold text-[#703a95] sm:text-3xl">21 Days</div>
                <p className="text-sm text-zinc-600">
                  Gratuity rate per year (for first 5 years)
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-2 text-2xl font-bold text-[#703a95] sm:text-3xl">30 Days</div>
                <p className="text-sm text-zinc-600">
                  Gratuity rate per year (after 5 years)
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-2 text-2xl font-bold text-[#703a95] sm:text-3xl">
                  0% Tax
                </div>
                <p className="text-sm text-zinc-600">
                  Gratuity is 100% tax-free in UAE
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-2 text-2xl font-bold text-[#703a95] sm:text-3xl">
                  2 Years
                </div>
                <p className="text-sm text-zinc-600">
                  Maximum gratuity cap (of basic salary)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Jump Links / Table of Contents */}
        <section className="bg-gradient-to-b from-[#fdf4ff] to-white py-10 sm:py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="mb-4 text-center text-lg font-semibold text-zinc-900 sm:mb-6 sm:text-xl">
              Jump to Section
            </h2>
            <nav
              aria-label="Page navigation"
              className="flex flex-wrap justify-center gap-2 sm:gap-3"
            >
              <a
                href="#what-is-gratuity"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-[#703a95] transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
              >
                What is Gratuity
              </a>
              <a
                href="#gratuity-formula"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-[#703a95] transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
              >
                Calculation Formula
              </a>
              <a
                href="#gratuity-conditions"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-[#703a95] transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
              >
                Conditions & Rules
              </a>
              <a
                href="#payment-rules"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-[#703a95] transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
              >
                Payment Rules
              </a>
              <a
                href="#taxation"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-[#703a95] transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
              >
                Taxation Rules
              </a>
              <a
                href="#faq"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-[#703a95] transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
              >
                FAQs
              </a>
            </nav>
          </div>
        </section>

        {/* What is Gratuity Section */}
        <section id="what-is-gratuity" className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="prose prose-lg prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#703a95] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-4 prose-ul:mb-4 prose-li:mb-1">
              <h2 className="mb-6 text-3xl font-bold text-zinc-900">
                What is Gratuity in UAE?
              </h2>

              {/* Featured Snippet Optimized Definition */}
              <div className="mb-6 rounded-2xl border-l-4 border-[#703a95] bg-[#fdf4ff] p-6">
                <p className="mb-0 text-lg font-medium text-zinc-900">
                  <strong>Gratuity</strong> is a mandatory end-of-service
                  benefit payment that UAE employers must provide to employees
                  who complete at least one year of continuous service. The
                  amount is calculated based on the employee{"'"}s basic salary
                  and length of service, as per UAE Federal Labour Law No. (33)
                  of 2021.
                </p>
              </div>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Key Gratuity Facts:
              </h3>
              <ul className="mb-4 ml-6 list-disc text-zinc-600">
                <li>
                  <strong>Eligibility:</strong> Minimum 1 year of continuous
                  service
                </li>
                <li>
                  <strong>Payment Timeline:</strong> Within 14 days of contract
                  termination
                </li>
                <li>
                  <strong>Tax Status:</strong> 100% tax-free in UAE
                </li>
                <li>
                  <strong>Calculation Basis:</strong> Basic salary (excluding
                  allowances)
                </li>
                <li>
                  <strong>Maximum Cap:</strong> 2 years of total basic salary
                </li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Who is Eligible for Gratuity?
              </h3>
              <p className="mb-4 leading-relaxed text-zinc-600">
                Employees who complete at least one year of continuous service
                with an employer are eligible for gratuity. Employees who resign
                before completing one year are not entitled to gratuity pay.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                When is Gratuity Paid?
              </h3>
              <p className="leading-relaxed text-zinc-600">
                UAE employers are required by law to pay gratuity within 14 days
                from the date of contract termination. Failure to comply with
                this timeline can result in legal penalties and additional
                compensation owed to the employee.
              </p>
            </div>
          </div>
        </section>

        {/* Gratuity Calculation Formula Section */}
        <section id="gratuity-formula" className="bg-zinc-50 py-12 lg:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="prose prose-lg prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#703a95] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-4 prose-ul:mb-4 prose-li:mb-1">
              <h2 className="mb-6 text-3xl font-bold text-zinc-900">
                UAE Gratuity Calculation Formula
              </h2>

              {/* Quick Reference Table - Featured Snippet Optimized */}
              <div className="mb-8 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
                <table className="w-full">
                  <thead className="bg-zinc-50">
                    <tr>
                      <th className="border-b border-zinc-200 px-6 py-4 text-left text-sm font-semibold text-zinc-900">
                        Years of Service
                      </th>
                      <th className="border-b border-zinc-200 px-6 py-4 text-left text-sm font-semibold text-zinc-900">
                        Gratuity Rate
                      </th>
                      <th className="border-b border-zinc-200 px-6 py-4 text-left text-sm font-semibold text-zinc-900">
                        Calculation
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-100">
                      <td className="px-6 py-4 text-zinc-700">1-5 years</td>
                      <td className="px-6 py-4 text-zinc-700">21 days/year</td>
                      <td className="px-6 py-4 text-zinc-700">
                        Years × Salary × (21/30)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-zinc-700">5+ years</td>
                      <td className="px-6 py-4 text-zinc-700">
                        21 days (first 5 years) + 30 days (additional years)
                      </td>
                      <td className="px-6 py-4 text-zinc-700">
                        (5 × Salary × 21/30) + ((Years-5) × Salary)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mb-8 overflow-x-auto rounded-2xl border border-zinc-200 bg-white p-6">
                <p className="mb-4 text-sm font-semibold text-zinc-900">
                  For 1-5 years of service:
                </p>
                <code className="mb-6 block rounded-xl bg-zinc-100 p-4 font-mono text-lg text-zinc-900">
                  Gratuity = n × b × (21/30)
                </code>

                <p className="mb-4 text-sm font-semibold text-zinc-900">
                  For more than 5 years of service:
                </p>
                <code className="mb-4 block rounded-xl bg-zinc-100 p-4 font-mono text-lg text-zinc-900">
                  Gratuity = (5 × b × (21/30)) + ((n - 5) × b × (30/30))
                </code>

                <p className="text-sm text-zinc-600">Where:</p>
                <ul className="ml-6 list-disc text-zinc-600">
                  <li>
                    <strong>G</strong> = Total gratuity amount in AED
                  </li>
                  <li>
                    <strong>n</strong> = Number of years of service
                  </li>
                  <li>
                    <strong>b</strong> = Basic monthly salary in AED
                  </li>
                  <li>
                    <strong>21/30</strong> = 21 days{"'"} pay (for &le;5 years)
                  </li>
                  <li>
                    <strong>30/30</strong> = 30 days{"'"} pay (for &gt;5 years)
                  </li>
                </ul>
              </div>

              <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-2xl font-semibold text-zinc-900">
                  Gratuity Calculation Example
                </h3>
                <p className="mb-4 leading-relaxed text-zinc-600">
                  Let's say you earn AED 10,000 per month and have worked for 4
                  years:
                </p>
                <code className="mb-4 block rounded-xl bg-zinc-100 p-4 font-mono text-zinc-900">
                  Daily Salary = AED 10,000 ÷ 30 = AED 333.33
                  <br />
                  Gratuity per Year = 21 days × AED 333.33 = AED 7,000
                  <br />
                  Total Gratuity = 4 years × AED 7,000 = AED 28,000
                  <br />
                  <br />
                  <strong className="text-[#703a95]">
                    Final Gratuity = AED 28,000.00
                  </strong>
                </code>
                <p className="leading-relaxed text-zinc-600">
                  The calculation is based on 21 days' basic salary for each of
                  the 4 years of service (since service is 5 years or less). Each
                  year of service earns you 21/30 (70%) of your monthly basic
                  salary.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gratuity Conditions & Rules Section */}
        <section id="gratuity-conditions" className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="prose prose-lg prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#703a95] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-4 prose-ul:mb-4 prose-li:mb-1">
              <h2 className="mb-6 text-3xl font-bold text-zinc-900">
                UAE Gratuity Conditions & Eligibility Rules
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Resignation vs Termination
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                Understanding the difference between resignation and termination
                is crucial for your gratuity entitlement. When you resign after
                completing your contract term or after completing at least one
                year of service, you are entitled to full gratuity. However, if
                you resign before completing one year of service, you are not
                entitled to any gratuity. On the other hand, if your employer
                terminates your employment without valid cause, you are entitled
                to full gratuity regardless of your tenure. The termination must
                be unjustified for this rule to apply.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Limited vs Unlimited Contracts
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                Under the new UAE Labour Law (Federal Decree-Law No. 33 of 2021),
                there is no significant difference in gratuity calculation
                between limited (fixed-term) and unlimited contracts. Both
                contract types follow the same gratuity calculation formula based
                on years of service and basic salary. The key factor that
                determines your gratuity amount is your length of service, not
                the type of contract you hold. This simplification helps
                employees understand their rights without worrying about complex
                contract distinctions.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                What's Included in Basic Salary
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                Gratuity is calculated only on your basic salary as stated in
                your employment contract. This is an important distinction that
                affects your final gratuity amount significantly. Allowances such
                as housing, transport, utilities, education, or other variable
                components are NOT included in gratuity calculations unless they
                are explicitly part of your basic salary in your contract.
                Before calculating your gratuity, review your employment contract
                to understand what constitutes your basic salary. Some employers
                structure compensation packages with lower basic salary and
                higher allowances, which can result in lower gratuity payouts.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Part-Year Gratuity Calculation
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                UAE Labour Law calculates gratuity based on complete years of
                service. Service periods of less than one year typically do not
                qualify for gratuity if you resign. However, if you have worked
                more than one year, the gratuity calculation considers only the
                completed years of service. For example, if you have worked 3
                years and 7 months, your gratuity will be calculated based on 3
                years of service. The partial year (7 months in this case) is
                not included in the calculation. This is why the timing of your
                resignation can impact your gratuity amount.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Notice Period Requirements
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                The notice period affects your gratuity in specific ways. Under
                UAE Labour Law, the standard notice period is 30 days for
                unlimited contracts. While the notice period itself does not
                affect the gratuity calculation formula, failing to serve the
                required notice period may allow your employer to make deductions
                from your gratuity. If you leave without providing the required
                notice, your employer can deduct from your gratuity an amount
                equivalent to the notice period not served. This deduction is
                proportionate to your basic salary and the number of notice days
                not served.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Gratuity for Multiple Employers
              </h3>
              <p className="leading-relaxed text-zinc-600">
                Gratuity is employer-specific and each employment contract is
                treated independently. Gratuity does not transfer between
                employers or accumulate across different companies. If you work
                for multiple employers over your career, each employer is
                responsible for paying gratuity based on your service period
                with them only. Previous service with other employers does not
                count toward gratuity calculation with your current employer.
                When changing jobs, ensure you collect your gratuity from your
                previous employer before joining the new one, as each employment
                relationship stands alone for gratuity purposes.
              </p>
            </div>
          </div>
        </section>

        {/* Payment Rules Section */}
        <section id="payment-rules" className="bg-gradient-to-b from-[#fdf4ff] to-white py-12 lg:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="prose prose-lg prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#703a95] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-4 prose-ul:mb-4 prose-li:mb-1">
              <h2 className="mb-6 text-3xl font-bold text-zinc-900">
                Gratuity Payment Rules & Employer Deductions
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Payment Timeline
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                UAE employers are required by law to pay gratuity within 14 days
                from the date of termination of the employment contract. This
                timeline is strictly enforced, and failure to comply can result
                in legal penalties and additional compensation owed to the
                employee. If your employer delays gratuity payment beyond 14
                days, you have the right to file a complaint with the Ministry
                of Human Resources and Emiratisation (MOHRE). The 14-day period
                starts from the last working day, ensuring employees receive
                their end-of-service benefits promptly.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                When Can Employers Deduct from Gratuity
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                UAE Labour Law specifies circumstances under which employers can
                legally make deductions from gratuity payments. Employers can
                deduct from gratuity to recover any advance payments or loans
                owed to the company. If you fail to serve the required notice
                period, your employer may deduct an amount equivalent to the
                notice period not served. Additionally, if you are terminated for
                serious misconduct such as fraud, theft, violence, or causing
                material loss to the company (as defined in Article 44 of UAE
                Labour Law), you may forfeit your gratuity entirely. Arbitrary or
                unjustified deductions are not permitted under the law.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Gratuity Denial Circumstances
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                An employer cannot deny gratuity to eligible employees who have
                completed at least one year of service without valid cause.
                Gratuity denial is only permitted in specific situations: if the
                employee is terminated for serious misconduct as defined in
                Article 44 of UAE Labour Law, if the employee resigns before
                completing one year of service, or if the employment contract is
                terminated due to the employee's violation of legal provisions
                or the employment contract. Employees who believe their gratuity
                has been wrongfully denied can file a complaint with MOHRE or
                pursue legal action to recover their entitlement.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Documentation and Proof
              </h3>
              <p className="mb-6 leading-relaxed text-zinc-600">
                When leaving employment, it's important to maintain proper
                documentation for your gratuity claim. Request a formal
                calculation of your gratuity from your employer's HR or finance
                department. Keep copies of your employment contract, salary
                slips, bank statements, and any correspondence related to your
                gratuity payment. If your employer fails to pay gratuity within
                the 14-day period, these documents become essential evidence for
                any legal proceedings or MOHRE complaints. Written confirmation
                of your employment duration and basic salary helps ensure
                accurate gratuity calculation and protects your rights.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-zinc-900">
                Dispute Resolution
              </h3>
              <p className="leading-relaxed text-zinc-600">
                If you have a disagreement with your employer regarding gratuity
                calculation or payment, UAE provides several avenues for dispute
                resolution. The first step is typically filing a complaint with
                the Ministry of Human Resources and Emiratisation (MOHRE), which
                will attempt to mediate between the employee and employer. If
                mediation fails, the dispute can be referred to the relevant
                labour court for adjudication. Employees should act promptly as
                there are time limits for filing gratuity-related complaints.
                Legal consultation may be advisable for complex cases or
                significant gratuity amounts.
              </p>
            </div>
          </div>
        </section>

        {/* Taxation Rules Section */}
        <section id="taxation" className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="prose prose-lg prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#703a95] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-4 prose-ul:mb-4 prose-li:mb-1">
              <h2 className="mb-6 text-3xl font-bold text-zinc-900">
                Taxation Rules for Gratuity in UAE
              </h2>
              <p className="mb-4 leading-relaxed text-zinc-600">
                One of the most attractive aspects of working in the UAE is the
                tax-free environment. The UAE does not impose personal income
                tax on residents, which includes all employment-related income.
              </p>
              <p className="mb-4 leading-relaxed text-zinc-600">
                <strong>Gratuity is 100% tax-free</strong> in the UAE. Whether
                you work in the private sector or government sector, your entire
                gratuity amount is paid to you without any tax deductions. This
                makes the UAE one of the most favorable countries for
                end-of-service benefits.
              </p>
              <p className="mb-4 leading-relaxed text-zinc-600">
                The tax-free nature applies to:
              </p>
              <ul className="mb-4 ml-6 list-disc text-zinc-600">
                <li>Private sector employees</li>
                <li>Government sector employees</li>
                <li>Free zone employees</li>
                <li>All nationalities (UAE nationals and expatriates)</li>
              </ul>
              <p className="leading-relaxed text-zinc-600">
                However, if you plan to transfer your gratuity to your home
                country, you may be subject to local tax laws depending on your
                country of residence's tax treaties with the UAE.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <GratuityFAQ />
      </main>

      <Footer />

      {/* WebPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Gratuity Calculator UAE - Calculate End of Service Benefits",
            description:
              "Free UAE Gratuity Calculator. Calculate your gratuity as per UAE Labour Law instantly. Enter your salary, employment dates, and reason for exit to get accurate gratuity estimates.",
            url: "https://radixhr.com/gratuity-calculator",
            inLanguage: "en-US",
            isPartOf: {
              "@type": "WebSite",
              name: "RadixHR",
              url: "https://radixhr.com",
            },
            about: {
              "@type": "Thing",
              name: "UAE Gratuity Calculator",
              description:
                "Calculate end-of-service benefits according to UAE Labour Law",
            },
          }),
        }}
      />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Calculate Gratuity in UAE",
            description:
              "Step-by-step guide to calculate your gratuity using RadixHR's free calculator",
            step: [
              {
                "@type": "HowToStep",
                name: "Enter Last Drawn Basic Salary",
                text: "Enter your last drawn basic salary in AED",
              },
              {
                "@type": "HowToStep",
                name: "Select First Working Day",
                text: "Choose the date you started working with your employer",
              },
              {
                "@type": "HowToStep",
                name: "Select Last Working Day",
                text: "Choose your last working day with the employer",
              },
              {
                "@type": "HowToStep",
                name: "Select Reason for Exit",
                text: "Choose your reason for leaving (End of Contract, Resignation, Termination, or Redundancy)",
              },
              {
                "@type": "HowToStep",
                name: "Calculate Gratuity",
                text: "Click the Calculate gratuity button to see your estimated gratuity amount based on UAE Labour Law formula",
              },
            ],
          }),
        }}
      />
    </div>
  );
}
