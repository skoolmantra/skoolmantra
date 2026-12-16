"use client";

import React, { useEffect, useState } from "react";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
import {
  ArrowRight,
  Bell,
  Bus,
  ClipboardCheck,
  GraduationCap,
  IndianRupee,
  Layers,
  MessageSquare,
  PlayCircle,
  Sparkles,
  User,
  Users,
  Workflow,
} from "lucide-react";

const WHATSAPP_DEMO_URL =
  "https://wa.me/919335619629?text=Hi%20SkoolMantra%20team%2C%20I%20would%20like%20to%20book%20a%20personalised%20demo%20for%20our%20school.";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke="#0F9D58"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const FLOATING_CARDS = [
  {
    label: "Academics",
    icon: GraduationCap,
    pos: "-top-3 left-[16%]",
    delay: "120ms",
    floatDelay: "0s",
  },
  {
    label: "Fees & Finance",
    icon: IndianRupee,
    pos: "-top-6 left-[45%]",
    delay: "200ms",
    floatDelay: "0.8s",
  },
  {
    label: "Staff & HR",
    icon: Users,
    pos: "-top-2 right-[10%]",
    delay: "280ms",
    floatDelay: "1.6s",
  },
  {
    label: "Students",
    icon: User,
    pos: "top-[24%] left-[1%] sm:left-[2%]",
    delay: "360ms",
    floatDelay: "0.4s",
  },
  {
    label: "Admissions",
    icon: ClipboardCheck,
    pos: "bottom-[20%] left-[0%] sm:left-[1%]",
    delay: "440ms",
    floatDelay: "1.2s",
  },
  {
    label: "Transport",
    icon: Bus,
    pos: "top-[28%] right-[0%] sm:right-[1%]",
    delay: "520ms",
    floatDelay: "2s",
  },
  {
    label: "Communication",
    icon: MessageSquare,
    pos: "bottom-[18%] right-[0%] sm:right-[1%]",
    delay: "600ms",
    floatDelay: "0.6s",
  },
];

export function HomeHero() {
  const [mounted, setMounted] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 420);
      setScrollOffset(y * 0.04);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      aria-label="One School. Everything Connected."
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#F6FDF9] via-[#FFFFFF] to-[#F2FBF6] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <style>{`
        @keyframes heroFloatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .hero-float-card {
          animation: heroFloatGentle 5.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-float-card {
            animation: none !important;
          }
        }
      `}</style>

      {/* Subtle Mint-Green Ambient Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[8%] h-[480px] w-[480px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(167,243,208,0.68) 0%, rgba(255,255,255,0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[320px] w-[320px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(209,250,229,0.75) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-[5%]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN — Approved Content with Staggered Fade/Slide-Up Entrance */}
          <div className="lg:col-span-5">
            {/* Top Badge */}
            <div
              className={`inline-flex items-center gap-2 rounded-full border border-[#D4EFE2] bg-[#E8F8F0] px-4 py-1.5 font-sans text-[12px] font-bold uppercase tracking-[0.1em] text-[#0E5A42] transition-all duration-700 ease-out motion-reduce:transition-none ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <Sparkles
                className="h-3.5 w-3.5 text-[#0F9D58]"
                aria-hidden="true"
              />
              <span>INTRODUCING SCHOOL OS</span>
            </div>

            {/* Headline */}
            <h1
              className={`mt-5 font-heading text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0F1D21] transition-all duration-700 delay-75 ease-out motion-reduce:transition-none ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <span className="block">One School.</span>
              <span className="relative inline-block text-[#0F9D58]">
                Everything
                <svg
                  viewBox="0 0 260 12"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-3 w-full"
                >
                  <path
                    d="M4 9C80 3 180 3 256 9"
                    stroke="#34D399"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="block">Connected.</span>
            </h1>

            {/* Subheadline */}
            <p
              className={`mt-4 max-w-[490px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563] transition-all duration-700 delay-150 ease-out motion-reduce:transition-none ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              Your complete school operating system — bringing admissions,
              academics, finance, communication and everyday school operations
              together.
            </p>

            {/* CTA Buttons */}
            <div
              className={`mt-7 flex flex-wrap items-center gap-3.5 transition-all duration-700 delay-200 ease-out motion-reduce:transition-none ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <RequestEarlyAccessButton
                style={{ color: "#FFFFFF" }}
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#0F8A4E] px-6 sm:px-7 font-sans text-[14.5px] sm:text-[15px] font-semibold !text-white shadow-[0_10px_28px_rgba(15,138,78,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B6D3D] hover:shadow-[0_14px_32px_rgba(15,138,78,0.32)] whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Request Early Access</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </RequestEarlyAccessButton>

              <a
                href="#campus-tour"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#0F8A4E]/45 bg-white px-6 font-sans text-[14.5px] sm:text-[15px] font-semibold text-[#111816] shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A4E] hover:bg-[#F2FBF6] whitespace-nowrap"
              >
                <span>Explore School OS</span>
              </a>
            </div>

            {/* Supporting Microcopy */}
            <p
              className={`mt-3 font-sans text-[13px] font-medium text-[#0F8A4E] transition-all duration-700 delay-300 ease-out motion-reduce:transition-none ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              Now welcoming schools for Early Access.
            </p>

            {/* 3 Bottom Highlights */}
            <div
              className={`mt-8 grid grid-cols-3 gap-3 border-t border-[#E5EFEA] pt-6 transition-all duration-700 delay-300 ease-out motion-reduce:transition-none ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <div className="flex items-start gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F8F0] text-[#0F8A4E]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="font-heading text-[13px] font-bold text-[#111816]">
                    42 Modules
                  </p>
                  <p className="font-sans text-[11px] text-[#526066]">
                    in One Platform
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F8F0] text-[#0F8A4E]">
                  <Workflow className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="font-heading text-[13px] font-bold text-[#111816]">
                    Connected
                  </p>
                  <p className="font-sans text-[11px] text-[#526066]">
                    Workflows
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F8F0] text-[#0F8A4E]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="font-heading text-[13px] font-bold text-[#111816]">
                    For All
                  </p>
                  <p className="font-sans text-[11px] text-[#526066]">
                    School Types
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Laptop Dashboard + 7 Floating Feature Cards */}
          <div className="lg:col-span-7">
            <div
              className="relative mx-auto max-w-[740px] pt-10 pb-8 sm:pt-14 sm:pb-12 px-2 sm:px-10 transition-transform duration-300 ease-out motion-reduce:transform-none"
              style={{ transform: `translateY(-${scrollOffset}px)` }}
            >
              {/* Subtle Emerald Orbital Ring */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute inset-x-6 top-7 bottom-12 rounded-[50%] border border-[#34D399]/40 shadow-[0_0_28px_rgba(16,185,129,0.14)] -rotate-3"
              />

              {/* 7 Staggered Floating Feature Cards (Desktop/Tablet) */}
              {FLOATING_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    style={{ transitionDelay: card.delay }}
                    className={`hidden sm:block absolute z-30 transition-all duration-700 ease-out motion-reduce:transition-none ${
                      mounted
                        ? "scale-100 opacity-100"
                        : "scale-90 opacity-0"
                    } ${card.pos}`}
                  >
                    <div
                      style={{ animationDelay: card.floatDelay }}
                      className="hero-float-card flex flex-col items-center justify-center w-[94px] rounded-2xl border border-[#D4EFE2] bg-white/95 px-2.5 py-2.5 text-center shadow-[0_12px_28px_rgba(0,42,32,0.08)] backdrop-blur-md transition-shadow duration-200 hover:shadow-[0_16px_34px_rgba(15,138,78,0.16)]"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#0F9D58]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="mt-1.5 font-sans text-[10.5px] font-bold leading-tight text-[#111816]">
                        {card.label}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Center Large Laptop with Subtle Scale Reveal */}
              <div
                className={`relative z-20 mx-auto max-w-[510px] pt-4 sm:pt-10 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none ${
                  mounted
                    ? "scale-100 opacity-100"
                    : "scale-[0.96] opacity-0"
                }`}
              >
                {/* Laptop Lid */}
                <div className="rounded-t-[18px] border-[7px] border-[#181B1A] bg-[#181B1A] shadow-[0_28px_64px_rgba(0,42,32,0.2)]">
                  <div className="grid grid-cols-12 overflow-hidden rounded-[10px] bg-[#FAFDFB] text-left">
                    {/* Sidebar */}
                    <div className="col-span-3 border-r border-[#EFEFEF] bg-white p-2.5 space-y-1">
                      <div className="flex items-center gap-1.5 px-1 pb-2">
                        <BrandMark className="h-3.5 w-3.5 shrink-0" />
                        <span className="font-heading text-[10.5px] font-bold text-[#111816] truncate">
                          SkoolMantra
                        </span>
                      </div>
                      {[
                        { n: "Dashboard", a: true },
                        { n: "Students", a: false },
                        { n: "Academics", a: false },
                        { n: "Fees & Finance", a: false },
                        { n: "Staff & HR", a: false },
                        { n: "Transport", a: false },
                        { n: "Communication", a: false },
                        { n: "Reports", a: false },
                      ].map((item) => (
                        <div
                          key={item.n}
                          className={
                            item.a
                              ? "rounded-md bg-[#0F8A4E] px-2 py-1 font-sans text-[8.5px] font-semibold text-white"
                              : "rounded-md px-2 py-1 font-sans text-[8.5px] text-[#4B5563] truncate"
                          }
                        >
                          {item.n}
                        </div>
                      ))}
                    </div>

                    {/* Main Screen */}
                    <div className="col-span-9 p-3.5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-heading text-[12px] font-bold text-[#111816]">
                            School OS Overview
                          </p>
                          <p className="font-sans text-[8.5px] font-medium text-[#4B5563]">
                            Academic Session · All Campuses Connected
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#4B5563]">
                          <Bell className="h-3.5 w-3.5" />
                          <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[#0F8A4E] text-[8.5px] font-bold text-white">
                            A
                          </span>
                        </div>
                      </div>

                      {/* 4 Module Status Cards */}
                      <div className="grid grid-cols-4 gap-1.5">
                        {[
                          { v: "Students", l: "Profiles & ID", c: "text-[#0F8A4E]" },
                          { v: "Staff", l: "HR & Payroll", c: "text-[#6D4CC2]" },
                          { v: "Academics", l: "Exams & LMS", c: "text-[#2563EB]" },
                          { v: "Attendance", l: "Daily Sync", c: "text-[#D97706]" },
                        ].map((k) => (
                          <div
                            key={k.v}
                            className="rounded-lg border border-[#EFEFEF] bg-white p-2"
                          >
                            <p
                              className={`font-heading text-[10px] font-bold leading-none ${k.c}`}
                            >
                              {k.v}
                            </p>
                            <p className="mt-1 font-sans text-[7.5px] text-[#6B7280] truncate">
                              {k.l}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Fee Collection + Activity Chart */}
                      <div className="grid grid-cols-12 gap-2">
                        <div className="col-span-7 rounded-lg border border-[#EFEFEF] bg-white p-2.5">
                          <p className="font-sans text-[8px] font-medium text-[#6B7280]">
                            Fee Collection &amp; Receipts
                          </p>
                          <p className="mt-1 font-heading text-[11px] font-bold text-[#111816]">
                            UPI, Online &amp; Counter{" "}
                            <span className="text-[#0F8A4E]">Synced</span>
                          </p>
                          <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#E5EFEA]">
                            <div className="h-full w-[88%] rounded-full bg-[#0F9D58]" />
                          </div>
                        </div>
                        <div className="col-span-5 rounded-lg border border-[#EFEFEF] bg-white p-2.5 flex items-end gap-1.5 h-[68px]">
                          {[40, 56, 68, 76, 88, 100].map((h, i) => (
                            <div
                              key={i}
                              style={{ height: `${h}%` }}
                              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#0F8A4E] to-[#34D399]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metallic Laptop Base */}
                <div className="h-3.5 w-[106%] -ml-[3%] rounded-b-xl bg-gradient-to-b from-[#E5E7EB] via-[#D1D5DB] to-[#9CA3AF] shadow-lg" />

                {/* Soft Mint Ambient Shadow Under Laptop */}
                <div
                  aria-hidden="true"
                  className="mx-auto -mt-1 h-7 w-[90%] rounded-[50%] bg-gradient-to-b from-[#A7F3D0]/70 via-[#6EE7B7]/40 to-transparent blur-[2px]"
                />
              </div>

              {/* Mobile Compact Feature Cards (< sm) */}
              <div className="mt-6 grid grid-cols-3 gap-2 sm:hidden">
                {FLOATING_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="flex flex-col items-center rounded-xl border border-[#D4EFE2] bg-white px-2 py-2.5 text-center shadow-2xs"
                    >
                      <Icon className="h-4 w-4 text-[#0F9D58]" />
                      <span className="mt-1 font-sans text-[9.5px] font-bold text-[#111816] leading-tight">
                        {card.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
