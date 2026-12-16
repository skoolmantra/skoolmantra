import React from "react";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
import {
  ArrowRight,
  Calendar,
  Gift,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const BENEFIT_CHIPS = [
  { icon: Zap, label: "Faster Operations" },
  { icon: Users, label: "Happier Parents" },
  { icon: TrendingUp, label: "More Efficient Schools" },
];

export function HomeFinalCta() {
  return (
    <section
      aria-label="Schools that wait, fall behind."
      className="w-full bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#DCEFE5] px-6 py-14 sm:px-12 sm:py-18 lg:py-22 text-center shadow-[0_18px_50px_rgba(0,42,32,0.06)]"
          style={{
            background:
              "radial-gradient(circle at 8% 12%, rgba(209,247,228,0.85) 0%, transparent 45%), radial-gradient(circle at 92% 18%, rgba(201,245,222,0.8) 0%, transparent 48%), linear-gradient(180deg, #F3FCF7 0%, #FAFDFB 60%, #ECFAF2 100%)",
          }}
        >
          {/* Subtle Bottom Decorative Waves */}
          <svg
            viewBox="0 0 1200 110"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 w-full opacity-55"
          >
            <path
              d="M0 60C180 15 360 95 600 75C840 55 1020 15 1200 45V110H0V60Z"
              fill="#BFEFD7"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-[760px]">
            {/* Top 3 Green Spark Dashes */}
            <svg
              viewBox="0 0 48 28"
              fill="none"
              aria-hidden="true"
              className="mx-auto mb-3 h-6 w-10 text-[#0F9D58]"
            >
              <path
                d="M14 22L8 10M24 20V4M34 22L40 10"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            {/* 2-Line Headline */}
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0F1D21]">
              <span className="block">Schools That Wait,</span>
              <span className="relative inline-block text-[#0F8A46]">
                Fall Behind.
                <svg
                  viewBox="0 0 260 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[82%] h-3"
                >
                  <path
                    d="M4 10C80 3 180 3 256 10"
                    stroke="#0F8A46"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="mx-auto mt-6 max-w-[640px] font-sans text-[16px] sm:text-[18px] leading-relaxed text-[#2D3A3E]">
              Parents expect digital convenience, timely communication and
              transparent school operations. It&apos;s time your school moved
              forward.
            </p>

            {/* 3 Benefit Chips */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {BENEFIT_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCE8E3] bg-white/95 px-4 py-2 font-sans text-[13.5px] font-semibold text-[#111816] shadow-2xs"
                  >
                    <Icon
                      className="h-4 w-4 text-[#0F8A46]"
                      aria-hidden="true"
                    />
                    <span>{chip.label}</span>
                  </span>
                );
              })}
            </div>

            {/* Primary CTA + Secondary Offer Badge */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <RequestEarlyAccessButton
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0B8A42] to-[#087236] px-8 font-sans text-[16px] font-bold !text-white shadow-[0_12px_28px_rgba(11,138,66,0.3)] transition-all hover:brightness-105 whitespace-nowrap cursor-pointer"
              >
                <span>Request Early Access</span>
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </RequestEarlyAccessButton>

              <span className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full border border-[#E2E8DF] bg-[#FCFEF9] px-6 font-sans text-[15px] font-bold text-[#6B4E0A] shadow-2xs whitespace-nowrap">
                <Gift className="h-5 w-5 text-[#7CA81B]" aria-hidden="true" />
                <span>School Owners: Join Early Access</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
