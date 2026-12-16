"use client";

import React from "react";
import {
  Check,
  Database,
  Gift,
  Headset,
  Laptop,
  Presentation,
  Settings,
  ShieldCheck,
  ArrowLeftRight,
} from "lucide-react";

export function PricingIncludedSection() {
  return (
    <section
      id="whats-included"
      className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Mint Bottom-Corner Waves matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[280px] w-[360px] rounded-full bg-gradient-to-tr from-[#E3F8EA]/80 via-[#EEFBF2]/45 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 h-[340px] w-[420px] rounded-full bg-gradient-to-tl from-[#D9F6E4]/85 via-[#EEFBF2]/50 to-transparent blur-2xl"
      />

      <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F8EE] px-4 py-1.5 text-[13.5px] font-semibold text-[#0A6E31]">
            <Gift className="h-4 w-4 text-[#0A9E3E]" strokeWidth={2.2} />
            <span>What&apos;s Included</span>
          </div>

          <div className="relative mt-4 inline-block">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[42px] lg:text-[46px]">
              What&apos;s Included at{" "}
              <span className="text-[#0A9E3E]">No Extra Cost.</span>
            </h2>

            {/* Subtle 3-line Green Burst Accent (matching reference) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              fill="none"
              className="pointer-events-none absolute -right-9 -top-5 hidden h-9 w-9 text-[#0A6E31] md:block"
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

          <p className="mt-3 font-sans text-[15.5px] text-[#334155] sm:text-[17px]">
            Everything you need to get started and run your school smoothly.
          </p>
        </div>

        {/* Four Feature Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Card 1: ₹0 Data Migration */}
          <div className="flex flex-col items-center rounded-[24px] border border-[#E2F2E7] bg-white px-6 py-8 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="relative flex h-[74px] w-[86px] items-center justify-center rounded-2xl bg-[#ECF9F0]">
              <Database className="h-11 w-11 text-[#0A9E3E]" strokeWidth={1.9} />
              <span className="absolute -bottom-1 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0A9E3E] text-white shadow-xs">
                <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </div>
            <h3 className="mt-6 font-heading text-[21px] font-extrabold leading-snug text-[#0F172A]">
              <span className="text-[#0A9E3E]">₹0</span> Data Migration
            </h3>
            <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#334155]">
              Transfer your existing school data to SkoolMantra.
            </p>
          </div>

          {/* Card 2: ₹0 Setup & Configuration */}
          <div className="flex flex-col items-center rounded-[24px] border border-[#E2F2E7] bg-white px-6 py-8 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="relative flex h-[74px] w-[86px] items-center justify-center rounded-2xl bg-[#ECF9F0]">
              <Laptop className="h-11 w-11 text-[#0A9E3E]" strokeWidth={1.9} />
              <Settings
                className="absolute h-4 w-4 -translate-y-0.5 text-[#0A9E3E]"
                strokeWidth={2.4}
              />
            </div>
            <h3 className="mt-6 font-heading text-[21px] font-extrabold leading-snug text-[#0F172A]">
              <span className="text-[#0A9E3E]">₹0</span> Setup &amp;
              <br />
              Configuration
            </h3>
            <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#334155]">
              Complete school account setup and configuration.
            </p>
          </div>

          {/* Card 3: Training & Onboarding */}
          <div className="flex flex-col items-center rounded-[24px] border border-[#E2F2E7] bg-white px-6 py-8 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="flex h-[74px] w-[86px] items-center justify-center rounded-2xl bg-[#ECF9F0]">
              <Presentation
                className="h-11 w-11 text-[#0A9E3E]"
                strokeWidth={1.9}
              />
            </div>
            <h3 className="mt-6 font-heading text-[21px] font-extrabold leading-snug text-[#0F172A]">
              Training &amp;
              <br />
              Onboarding
            </h3>
            <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#334155]">
              Your team learns to use SkoolMantra with confidence.
            </p>
          </div>

          {/* Card 4: Ongoing Support */}
          <div className="flex flex-col items-center rounded-[24px] border border-[#E2F2E7] bg-white px-6 py-8 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="flex h-[74px] w-[86px] items-center justify-center rounded-2xl bg-[#ECF9F0]">
              <Headset className="h-11 w-11 text-[#0A9E3E]" strokeWidth={1.9} />
            </div>
            <h3 className="mt-6 font-heading text-[21px] font-extrabold leading-snug text-[#0F172A]">
              Ongoing Support
            </h3>
            <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#334155]">
              Reliable help from our team whenever you need it.
            </p>
          </div>
        </div>

        {/* Full-Width Billing Clarity & Transparency Strip */}
        <div className="mt-8 rounded-[22px] border border-[#DCF3E3] bg-[#EFFBF2] px-6 py-5 shadow-[0_10px_28px_rgba(10,158,62,0.06)] sm:px-8 sm:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
            {/* Left Title Block */}
            <div className="flex items-center gap-4 lg:pr-7">
              <ShieldCheck
                className="h-10 w-10 shrink-0 text-[#0A9E3E]"
                strokeWidth={2}
              />
              <div className="h-10 w-px shrink-0 bg-[#D3ECD9]" />
              <p className="font-heading text-[20px] font-extrabold leading-[1.2] text-[#0A5A28]">
                Billing Clarity &amp;
                <br />
                Transparency
              </p>
            </div>

            {/* Three Clarity Points */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#D3ECD9] pt-4 sm:grid-cols-3 lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-0 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              {/* Item 1 */}
              <div className="flex items-center gap-2.5 lg:pr-6">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0A9E3E] text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="font-sans text-[14.5px] font-medium text-[#0F172A]">
                  No hidden costs.
                </span>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-2.5 lg:border-l lg:border-[#D3ECD9] lg:px-6">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0A9E3E] text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="font-sans text-[14.5px] font-medium leading-snug text-[#0F172A]">
                  WhatsApp, SMS and payment gateway charges clearly disclosed.
                </span>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-2.5 lg:border-l lg:border-[#D3ECD9] lg:pl-6">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0A9E3E] text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="font-sans text-[14.5px] font-medium leading-snug text-[#0F172A]">
                  Simple, predictable billing.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
