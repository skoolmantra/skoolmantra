"use client";

import React, { useState } from "react";
import { Calculator, ChevronDown, ChevronUp, Gift, Info, Sparkles } from "lucide-react";
import type { BillingCycle, PricingRegion } from "@/components/pricing/PricingChoosePlan";

const SLIDER_STOPS = [100, 250, 500, 1000, 2000, 5000] as const;
const STOP_LABELS = ["100", "250", "500", "1,000", "2,000", "5,000+"] as const;
const FREE_STUDENT_LIMIT = 100;
const MONTHLY_RATE_INR = 10;
const YEARLY_RATE_INR = 99;
const MONTHLY_RATE_USD = 1;
const YEARLY_RATE_USD = 9.9;
const MAX_STUDENTS = 1_000_000;

function formatCurrency(amount: number, isUsd: boolean): string {
  if (isUsd) {
    const hasDecimals = Math.abs(amount - Math.round(amount)) > 0.001;
    return `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2,
    })}`;
  }
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

/**
 * Maps a student count to a 0..100 slider percentage aligned with SLIDER_STOPS.
 */
function studentsToSliderPercent(count: number): number {
  if (count <= SLIDER_STOPS[0]) return 0;
  const lastIdx = SLIDER_STOPS.length - 1;
  if (count >= SLIDER_STOPS[lastIdx]) return 100;

  for (let i = 0; i < lastIdx; i++) {
    const low = SLIDER_STOPS[i];
    const high = SLIDER_STOPS[i + 1];
    if (count >= low && count <= high) {
      const segmentStart = (i / lastIdx) * 100;
      const segmentWidth = 100 / lastIdx;
      const ratio = (count - low) / (high - low);
      return segmentStart + ratio * segmentWidth;
    }
  }
  return 0;
}

/**
 * Maps a 0..100 slider percentage back to a clean student count.
 */
function sliderPercentToStudents(percent: number): number {
  const clamped = Math.max(0, Math.min(100, percent));
  const lastIdx = SLIDER_STOPS.length - 1;
  const scaled = (clamped / 100) * lastIdx;
  const idx = Math.min(Math.floor(scaled), lastIdx - 1);
  const frac = scaled - idx;
  const low = SLIDER_STOPS[idx];
  const high = SLIDER_STOPS[idx + 1];
  const raw = low + frac * (high - low);
  const step = raw < 500 ? 10 : raw < 2000 ? 25 : 50;
  return Math.round(raw / step) * step;
}

interface PricingCalculatorProps {
  region?: PricingRegion;
  billingCycle?: BillingCycle;
}

export function PricingCalculator({
  region = "india",
  billingCycle = "monthly",
}: PricingCalculatorProps) {
  const [students, setStudents] = useState<number>(100);
  const [inputValue, setInputValue] = useState<string>("100");

  const isUsd = region === "international";
  const isFree = students <= FREE_STUDENT_LIMIT;
  const freeCount = Math.min(students, FREE_STUDENT_LIMIT);
  const chargeableStudents = Math.max(0, students - FREE_STUDENT_LIMIT);
  const monthlyCost = chargeableStudents * (isUsd ? MONTHLY_RATE_USD : MONTHLY_RATE_INR);
  const yearlyCost = chargeableStudents * (isUsd ? YEARLY_RATE_USD : YEARLY_RATE_INR);

  const primaryAmount = billingCycle === "yearly" ? yearlyCost : monthlyCost;
  const primaryUnit = billingCycle === "yearly" ? "/ year" : "/ month";
  const secondaryAmount = billingCycle === "yearly" ? monthlyCost : yearlyCost;
  const secondaryUnit = billingCycle === "yearly" ? "/ month" : "/ year";

  const sliderPercent = studentsToSliderPercent(students);

  const updateStudents = (next: number) => {
    const safe = Math.max(0, Math.min(MAX_STUDENTS, Math.floor(next)));
    setStudents(safe);
    setInputValue(String(safe));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    if (raw === "") {
      setInputValue("");
      setStudents(0);
      return;
    }
    const parsed = Math.min(MAX_STUDENTS, parseInt(raw, 10));
    setInputValue(String(parsed));
    setStudents(parsed);
  };

  const handleInputBlur = () => {
    if (inputValue === "") {
      setInputValue("0");
      setStudents(0);
    }
  };

  const handleStep = (delta: number) => {
    updateStudents(students + delta);
  };

  return (
    <section
      id="pricing-calculator"
      className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Mint Background Curves matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#E3F8EA]/70 via-[#EEFBF2]/40 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-[#DCF7E6]/80 via-[#EEFBF2]/50 to-transparent blur-2xl"
      />

      <div className="relative mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F8EE] px-4 py-1.5 text-[13.5px] font-semibold text-[#0A6E31]">
            <Calculator className="h-4 w-4 text-[#0A9E3E]" strokeWidth={2.2} />
            <span>Estimate Your Cost</span>
          </div>

          <h2 className="mt-4 font-heading text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[42px] lg:text-[46px]">
            See Your <span className="text-[#0A9E3E]">Estimated Cost</span> in Seconds.
          </h2>

          <p className="mt-3 font-sans text-[15.5px] text-[#334155] sm:text-[17px]">
            Enter your total number of students to calculate your plan cost.
          </p>
        </div>

        {/* Main Rounded Calculator Card */}
        <div className="mt-10 rounded-[28px] border border-[#B5E8C7] bg-white p-6 shadow-[0_14px_45px_rgba(10,158,62,0.08)] sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Side: Input, Slider & Dynamic Status Banner */}
            <div className="lg:col-span-7">
              <label
                htmlFor="calculator-student-input"
                className="block font-sans text-[16px] font-bold text-[#0F172A]"
              >
                Total Number of Students
              </label>

              {/* Numeric Input + Slider Row */}
              <div className="mt-3.5 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                {/* Numeric Input with Up/Down Steppers */}
                <div className="relative flex h-[54px] w-full shrink-0 items-center justify-between rounded-2xl border border-[#B7E4C7] bg-white px-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] focus-within:border-[#0A9E3E] focus-within:ring-2 focus-within:ring-[#0A9E3E]/15 sm:w-[168px]">
                  <input
                    id="calculator-student-input"
                    type="text"
                    inputMode="numeric"
                    aria-label="Total number of students"
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    className="w-full bg-transparent font-heading text-[24px] font-bold text-[#0F172A] outline-none"
                  />
                  <div className="flex flex-col items-center justify-center pl-2">
                    <button
                      type="button"
                      onClick={() => handleStep(students < 500 ? 10 : 50)}
                      aria-label="Increase student count"
                      className="flex h-5 w-6 items-center justify-center rounded text-[#334155] transition-colors hover:bg-[#E8F8EE] hover:text-[#0A9E3E] cursor-pointer"
                    >
                      <ChevronUp className="h-4 w-4" strokeWidth={2.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(students <= 500 ? -10 : -50)}
                      aria-label="Decrease student count"
                      className="flex h-5 w-6 items-center justify-center rounded text-[#334155] transition-colors hover:bg-[#E8F8EE] hover:text-[#0A9E3E] cursor-pointer"
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                {/* Synchronized Range Slider */}
                <div className="w-full pt-1.5 sm:pt-3">
                  <div className="relative flex items-center">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                      <div
                        className="h-full rounded-full bg-[#0A9E3E] transition-all duration-100"
                        style={{ width: `${sliderPercent}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={0.5}
                      value={sliderPercent}
                      aria-label="Select total number of students"
                      onChange={(e) => {
                        const nextStudents = sliderPercentToStudents(Number(e.target.value));
                        updateStudents(nextStudents);
                      }}
                      className="absolute inset-0 h-6 w-full cursor-pointer opacity-0"
                    />
                    {/* Custom Thumb */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-white bg-[#0A9E3E] shadow-[0_2px_8px_rgba(10,158,62,0.45)] transition-all duration-100"
                      style={{ left: `${sliderPercent}%` }}
                    />
                  </div>

                  {/* Clickable Stop Labels */}
                  <div className="mt-3.5 flex items-center justify-between">
                    {SLIDER_STOPS.map((stop, idx) => (
                      <button
                        key={stop}
                        type="button"
                        onClick={() => updateStudents(stop)}
                        className={`font-sans text-[12.5px] transition-colors cursor-pointer ${
                          students === stop
                            ? "font-bold text-[#0A9E3E]"
                            : "font-medium text-[#475569] hover:text-[#0A9E3E]"
                        }`}
                      >
                        {STOP_LABELS[idx]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Free / Chargeable Status Banner */}
              <div className="relative mt-6 flex items-center gap-4 rounded-2xl bg-[#EAFCE9] px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/75 text-[#0A9E3E]">
                  {isFree ? (
                    <Gift className="h-7 w-7 text-[#0A9E3E]" strokeWidth={2} />
                  ) : (
                    <Sparkles className="h-6 w-6 text-[#0A9E3E]" strokeWidth={2} />
                  )}
                </div>

                <div className="min-w-0 flex-1 pr-6">
                  {isFree ? (
                    <>
                      <p className="font-heading text-[20px] font-extrabold leading-tight text-[#0A6E31] sm:text-[22px]">
                        Hurray! It&apos;s free for you!
                      </p>
                      <p className="mt-0.5 font-sans text-[14px] text-[#1E3A2F] sm:text-[15px]">
                        Your first 100 students are absolutely free.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-heading text-[18px] font-extrabold leading-tight text-[#0A6E31] sm:text-[20px]">
                        {freeCount.toLocaleString("en-IN")} students free ·{" "}
                        {chargeableStudents.toLocaleString("en-IN")} students chargeable
                      </p>
                      <p className="mt-0.5 font-sans text-[13.5px] text-[#1E3A2F] sm:text-[14.5px]">
                        Your first 100 students are free. Pricing applies only to the additional{" "}
                        {chargeableStudents.toLocaleString("en-IN")} students.
                      </p>
                    </>
                  )}
                </div>

                {/* Decorative 3-line Green Burst Accent (matching reference) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  fill="none"
                  className="pointer-events-none absolute -top-2 right-5 h-9 w-9 text-[#0A9E3E]"
                >
                  <path
                    d="M8 14L12 4"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 19L26 12"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 27L30 25"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Right Side: Live Estimated Cost Output */}
            <div className="flex flex-col items-center justify-center border-t border-[#E5E7EB] pt-6 text-center lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-sans text-[16px] font-bold text-[#0F172A]">
                Estimated Cost
              </p>

              <div className="relative mt-2 inline-flex items-baseline justify-center gap-1.5">
                <span className="font-heading text-[54px] font-extrabold leading-none tracking-[-0.03em] text-[#0A9E3E] sm:text-[64px]">
                  {formatCurrency(primaryAmount, isUsd)}
                </span>
                <span className="font-sans text-[20px] font-medium text-[#1E293B] sm:text-[22px]">
                  {primaryUnit}
                </span>

                {/* Decorative 3-line Green Burst Accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  fill="none"
                  className="pointer-events-none absolute -right-8 -top-3 hidden h-8 w-8 text-[#0A9E3E] sm:block"
                >
                  <path
                    d="M8 14L12 4"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 19L26 12"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 27L30 25"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Alternate Billing Cycle Pill */}
              <div className="mt-4 inline-flex items-center justify-center rounded-full bg-[#EAFCE9] px-7 py-2.5">
                <span className="font-heading text-[18px] font-bold text-[#0A6E31] sm:text-[20px]">
                  {formatCurrency(secondaryAmount, isUsd)} {secondaryUnit}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Info Strip */}
          <div className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#F1FAF4] px-4 py-3 text-center">
            <Info className="h-4 w-4 shrink-0 text-[#0A9E3E]" strokeWidth={2.2} />
            <p className="font-sans text-[13.5px] text-[#1E293B] sm:text-[14.5px]">
              After 100 students:{" "}
              <span className="font-bold text-[#0F172A]">
                {isUsd ? "$1 per student / month" : "₹10 per student / month"}
              </span>{" "}
              or{" "}
              <span className="font-bold text-[#0F172A]">
                {isUsd ? "$9.90 per student / year." : "₹99 per student / year."}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
