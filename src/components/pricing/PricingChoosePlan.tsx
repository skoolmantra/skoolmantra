"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Gift,
  Tag,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type PricingRegion = "india" | "international" | "custom";
export type BillingCycle = "monthly" | "yearly";

const BOTTOM_BENEFITS = [
  "Full platform access (all 42 modules)",
  "All five mobile apps",
  "No setup or migration charges",
  "No module limits",
];

interface PricingChoosePlanProps {
  region: PricingRegion;
  onRegionChange: (region: PricingRegion) => void;
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
}

export function PricingChoosePlan({
  region,
  onRegionChange,
  billingCycle,
  onBillingCycleChange,
}: PricingChoosePlanProps) {
  const setRegion = onRegionChange;
  const setBillingCycle = onBillingCycleChange;

  return (
    <section
      id="plans"
      aria-label="Choose Your Plan — Simple, Transparent & Flexible Pricing."
      className="w-full bg-white py-16 sm:py-20 lg:py-24 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F7EE] px-4 py-1.5 font-sans text-[13px] font-bold text-[#0E5A42]">
            <Tag className="h-3.5 w-3.5 text-[#0F8A46]" aria-hidden="true" />
            <span>Choose Your Plan</span>
          </span>

          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F1D21]">
            Simple, Transparent &amp;{" "}
            <span className="text-[#0F9D3E]">Flexible Pricing.</span>
          </h2>

          <p className="mt-2.5 font-sans text-[15.5px] sm:text-[17px] text-[#4B5563]">
            Select the plan that fits your school — India, International or
            Custom.
          </p>
        </div>

        {/* 3 Interactive Pricing Tabs */}
        <div
          role="tablist"
          aria-label="Pricing region"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={region === "india"}
            onClick={() => setRegion("india")}
            className={cn(
              "inline-flex h-12 items-center gap-2.5 rounded-full px-6 font-sans text-[15px] font-bold transition-all cursor-pointer",
              region === "india"
                ? "bg-gradient-to-r from-[#0FA942] to-[#087E34] text-white shadow-[0_8px_22px_rgba(11,138,66,0.28)]"
                : "border border-[#E5EAE8] bg-[#F7F9FB] text-[#111816] hover:bg-[#EDF3F7]"
            )}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              🇮🇳
            </span>
            <span>India (INR)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={region === "international"}
            onClick={() => setRegion("international")}
            className={cn(
              "inline-flex h-12 items-center gap-2.5 rounded-full px-6 font-sans text-[15px] font-bold transition-all cursor-pointer",
              region === "international"
                ? "bg-gradient-to-r from-[#0FA942] to-[#087E34] text-white shadow-[0_8px_22px_rgba(11,138,66,0.28)]"
                : "border border-[#E5EAE8] bg-[#F7F9FB] text-[#111816] hover:bg-[#EDF3F7]"
            )}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              🇺🇸
            </span>
            <span>International (USD)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={region === "custom"}
            onClick={() => setRegion("custom")}
            className={cn(
              "inline-flex h-12 items-center gap-2.5 rounded-full px-6 font-sans text-[15px] font-bold transition-all cursor-pointer",
              region === "custom"
                ? "bg-gradient-to-r from-[#0FA942] to-[#087E34] text-white shadow-[0_8px_22px_rgba(11,138,66,0.28)]"
                : "border border-[#E5EAE8] bg-[#F7F9FB] text-[#111816] hover:bg-[#EDF3F7]"
            )}
          >
            <Building2
              className={cn(
                "h-4.5 w-4.5",
                region === "custom" ? "text-white" : "text-[#6D4CC2]"
              )}
              aria-hidden="true"
            />
            <span>Custom / Enterprise</span>
          </button>
        </div>

        {/* Active Tab Content */}
        <div className="mt-9">
          {/* TAB 1: INDIA (INR) */}
          {region === "india" && (
            <div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Monthly Plan Card */}
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  aria-pressed={billingCycle === "monthly"}
                  className={cn(
                    "relative flex flex-col items-center rounded-[24px] p-7 sm:p-8 text-center transition-all cursor-pointer",
                    billingCycle === "monthly"
                      ? "border-2 border-[#0F9D3E] bg-white shadow-[0_14px_36px_rgba(15,157,62,0.12)]"
                      : "border border-[#E5EAE8] bg-[#FAFDFB] hover:border-[#0F9D3E]/40"
                  )}
                >
                  <div className="flex w-full items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2",
                        billingCycle === "monthly"
                          ? "border-[#0F9D3E] bg-[#0F9D3E]"
                          : "border-[#CBD5E1] bg-white"
                      )}
                    >
                      {billingCycle === "monthly" && (
                        <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="font-heading text-[18px] font-bold text-[#111816]">
                      Monthly Plan
                    </span>
                  </div>

                  <p className="mt-5 font-heading text-5xl sm:text-[64px] font-extrabold leading-none tracking-[-0.03em] text-[#0F8A42]">
                    ₹10
                  </p>
                  <p className="mt-2 font-sans text-[16px] font-medium text-[#111816]">
                    per student / month
                  </p>
                </button>

                {/* Yearly Plan Card */}
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  aria-pressed={billingCycle === "yearly"}
                  className={cn(
                    "relative flex flex-col items-center rounded-[24px] p-7 sm:p-8 text-center transition-all cursor-pointer",
                    billingCycle === "yearly"
                      ? "border-2 border-[#0F9D3E] bg-white shadow-[0_14px_36px_rgba(15,157,62,0.12)]"
                      : "border border-[#E5EAE8] bg-[#FAFDFB] hover:border-[#0F9D3E]/40"
                  )}
                >
                  <span className="absolute top-4 right-4 rounded-full bg-[#C8F5B8] px-3.5 py-1 font-sans text-[12.5px] font-bold text-[#0B5A28]">
                    Save 17%
                  </span>

                  <div className="flex w-full items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2",
                        billingCycle === "yearly"
                          ? "border-[#0F9D3E] bg-[#0F9D3E]"
                          : "border-[#CBD5E1] bg-white"
                      )}
                    >
                      {billingCycle === "yearly" && (
                        <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="font-heading text-[18px] font-bold text-[#111816]">
                      Yearly Plan
                    </span>
                  </div>

                  <p className="mt-5 font-heading text-5xl sm:text-[64px] font-extrabold leading-none tracking-[-0.03em] text-[#0F8A42]">
                    ₹99
                  </p>
                  <p className="mt-2 font-sans text-[16px] font-medium text-[#111816]">
                    per student / year
                  </p>
                </button>
              </div>

              {/* Prominent Green Banner: First 100 students are free */}
              <div className="mx-auto mt-7 flex max-w-[660px] items-center justify-center gap-3 rounded-full bg-[#E3F8EA] border border-[#C6EED3] px-6 py-3.5 text-center">
                <Gift
                  className="h-6 w-6 shrink-0 text-[#0F8A42]"
                  aria-hidden="true"
                />
                <p className="font-heading text-[19px] sm:text-[21px] font-bold text-[#0B5A28]">
                  First <span className="text-[24px] font-extrabold">100</span>{" "}
                  students are free
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: INTERNATIONAL (USD) */}
          {region === "international" && (
            <div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Monthly Plan Card (USD) */}
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  aria-pressed={billingCycle === "monthly"}
                  className={cn(
                    "relative flex flex-col items-center rounded-[24px] p-7 sm:p-8 text-center transition-all cursor-pointer",
                    billingCycle === "monthly"
                      ? "border-2 border-[#0F9D3E] bg-white shadow-[0_14px_36px_rgba(15,157,62,0.12)]"
                      : "border border-[#E5EAE8] bg-[#FAFDFB] hover:border-[#0F9D3E]/40"
                  )}
                >
                  <div className="flex w-full items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2",
                        billingCycle === "monthly"
                          ? "border-[#0F9D3E] bg-[#0F9D3E]"
                          : "border-[#CBD5E1] bg-white"
                      )}
                    >
                      {billingCycle === "monthly" && (
                        <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="font-heading text-[18px] font-bold text-[#111816]">
                      Monthly Plan
                    </span>
                  </div>

                  <p className="mt-5 font-heading text-5xl sm:text-[64px] font-extrabold leading-none tracking-[-0.03em] text-[#0F8A42]">
                    $1
                  </p>
                  <p className="mt-2 font-sans text-[16px] font-medium text-[#111816]">
                    per student / month
                  </p>
                </button>

                {/* Yearly Plan Card (USD) */}
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  aria-pressed={billingCycle === "yearly"}
                  className={cn(
                    "relative flex flex-col items-center rounded-[24px] p-7 sm:p-8 text-center transition-all cursor-pointer",
                    billingCycle === "yearly"
                      ? "border-2 border-[#0F9D3E] bg-white shadow-[0_14px_36px_rgba(15,157,62,0.12)]"
                      : "border border-[#E5EAE8] bg-[#FAFDFB] hover:border-[#0F9D3E]/40"
                  )}
                >
                  <span className="absolute top-4 right-4 rounded-full bg-[#C8F5B8] px-3.5 py-1 font-sans text-[12.5px] font-bold text-[#0B5A28]">
                    Save 17%
                  </span>

                  <div className="flex w-full items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2",
                        billingCycle === "yearly"
                          ? "border-[#0F9D3E] bg-[#0F9D3E]"
                          : "border-[#CBD5E1] bg-white"
                      )}
                    >
                      {billingCycle === "yearly" && (
                        <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="font-heading text-[18px] font-bold text-[#111816]">
                      Yearly Plan
                    </span>
                  </div>

                  <p className="mt-5 font-heading text-5xl sm:text-[64px] font-extrabold leading-none tracking-[-0.03em] text-[#0F8A42]">
                    $9.90
                  </p>
                  <p className="mt-2 font-sans text-[16px] font-medium text-[#111816]">
                    per student / year
                  </p>
                </button>
              </div>

              {/* Prominent Green Banner: First 100 students are free */}
              <div className="mx-auto mt-7 flex max-w-[660px] items-center justify-center gap-3 rounded-full bg-[#E3F8EA] border border-[#C6EED3] px-6 py-3.5 text-center">
                <Gift
                  className="h-6 w-6 shrink-0 text-[#0F8A42]"
                  aria-hidden="true"
                />
                <p className="font-heading text-[19px] sm:text-[21px] font-bold text-[#0B5A28]">
                  First <span className="text-[24px] font-extrabold">100</span>{" "}
                  students are free
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOM / ENTERPRISE */}
          {region === "custom" && (
            <div className="mx-auto max-w-[580px] rounded-[24px] border border-[#DCECE4] bg-[#FAFDFB] p-8 sm:p-10 text-center shadow-[0_12px_32px_rgba(0,42,32,0.06)]">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F7EE] text-[#0F8A42]">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-[#111816]">
                Custom Pricing for Your School.
              </h3>
              <p className="mx-auto mt-2.5 max-w-[440px] font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
                Flexible solutions for large schools, trusts and multi-school
                groups.
              </p>
              <div className="mt-7 flex justify-center">
                <Link
                  href="/contact"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0FA942] to-[#087E34] px-7 font-sans text-[15px] font-bold !text-white shadow-[0_8px_22px_rgba(11,138,66,0.28)] transition-all hover:brightness-105"
                >
                  <span>Contact Us for Custom Pricing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Bottom 4 Benefits Row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-[#EAEAEA] pt-7">
          {BOTTOM_BENEFITS.map((benefit) => (
            <span
              key={benefit}
              className="inline-flex items-center gap-2 font-sans text-[13.5px] font-medium text-[#1F2937]"
            >
              <CheckCircle2
                className="h-4.5 w-4.5 shrink-0 text-[#0F9D3E]"
                aria-hidden="true"
              />
              <span>{benefit}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
