"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Database,
  Lock,
  MessageSquareText,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DemoPrompt {
  id: string;
  label: string;
  query: string;
  responseIntro: string;
  stats: { label: string; value: string }[];
  footnote: string;
}

const DEMO_PROMPTS: DemoPrompt[] = [
  {
    id: "attendance",
    label: "Attendance",
    query: "Show today’s attendance summary across all classes.",
    responseIntro:
      "Here is today’s attendance snapshot from your School OS records:",
    stats: [
      { label: "Classes Marked", value: "All Synced" },
      { label: "Student Status", value: "Updated" },
      { label: "Staff Attendance", value: "Recorded" },
    ],
    footnote: "Source: SkoolMantra Attendance Module · Preview Data",
  },
  {
    id: "fees",
    label: "Fee Status",
    query: "Summarise this month’s fee collection status.",
    responseIntro:
      "Here is the current fee collection overview from your Finance records:",
    stats: [
      { label: "Online & UPI", value: "Synced" },
      { label: "Counter Receipts", value: "Logged" },
      { label: "Pending Dues", value: "Listed" },
    ],
    footnote: "Source: SkoolMantra Fees & Finance Module · Preview Data",
  },
  {
    id: "admissions",
    label: "Admissions",
    query: "List recent admission enquiries needing follow-up.",
    responseIntro:
      "Here is the latest admission enquiry status from your Admissions desk:",
    stats: [
      { label: "New Enquiries", value: "Tracked" },
      { label: "Documents", value: "In Review" },
      { label: "Enrolments", value: "Active" },
    ],
    footnote: "Source: SkoolMantra Admissions Module · Preview Data",
  },
];

const AI_CAPABILITIES = [
  {
    icon: MessageSquareText,
    title: "Natural-Language School Queries",
    desc: "Ask questions about attendance, fees or student records in plain everyday language.",
  },
  {
    icon: Database,
    title: "Instant ERP Data Snapshots",
    desc: "Surface structured summaries directly from your connected SkoolMantra modules.",
  },
  {
    icon: Workflow,
    title: "Designed for School Workflows",
    desc: "Built around how principals, coordinators and school office staff work every day.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based & School-Private",
    desc: "Honours your institution’s existing user roles, access controls and data privacy.",
  },
];

export function HomeAiAssistantSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const current = DEMO_PROMPTS[activeIdx];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsGenerating(false);
      return;
    }

    setIsGenerating(true);
    const timer = setTimeout(() => {
      setIsGenerating(false);
    }, 420);

    return () => clearTimeout(timer);
  }, [activeIdx]);

  return (
    <section
      aria-label="Meet the Intelligence Behind Your School."
      className="relative w-full overflow-x-clip border-t border-[#EAEAEA] bg-[#F7FBF9] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-[5%]">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEED7] bg-white px-3.5 py-1.5 font-sans text-[12.5px] font-bold text-[#111816]">
              <Sparkles
                className="h-3.5 w-3.5 text-[#0F8A56]"
                aria-hidden="true"
              />
              <span>SkoolMantra AI</span>
            </span>
            <span className="inline-block rounded-full bg-[#E6F7EE] px-3 py-1.5 font-sans text-[12px] font-bold text-[#0E5A42]">
              Coming Soon
            </span>
          </div>

          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#111816]">
            Meet the Intelligence{" "}
            <span className="text-[#0F8A56]">Behind Your School.</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-[600px] font-sans text-[15.5px] sm:text-[17px] leading-relaxed text-[#4B5563]">
            Less manual work. Smarter decisions. A more efficient school.
          </p>
        </div>

        {/* Two-Column Content: Left AI Interface Preview, Right Capabilities */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Realistic AI Assistant / Dashboard Interface Preview */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] border border-[#D8E7DF] bg-white shadow-[0_22px_54px_rgba(0,42,32,0.09)]">
              {/* Top Window Header */}
              <div className="flex items-center justify-between border-b border-[#1A3F32] bg-[#0B2E23] px-5 py-3.5 text-white">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F8A56] text-white">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-heading text-[13.5px] font-bold text-white">
                      SkoolMantra AI Workspace
                    </p>
                    <p className="font-sans text-[10.5px] text-[#A7D7C5]">
                      Connected to School OS
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-sans text-[10.5px] font-semibold text-[#D1FAE5]">
                  Product Preview
                </span>
              </div>

              {/* Sample Query Selector Bar */}
              <div className="flex items-center gap-2 overflow-x-auto border-b border-[#EDF3F0] bg-[#FAFDFB] px-5 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <span className="shrink-0 font-sans text-[11px] font-semibold text-[#64748B]">
                  Sample query:
                </span>
                {DEMO_PROMPTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "shrink-0 rounded-full px-3 py-1 font-sans text-[11.5px] font-semibold transition-colors cursor-pointer",
                      idx === activeIdx
                        ? "bg-[#0F8A56] text-white"
                        : "border border-[#DCE8E1] bg-white text-[#334155] hover:border-[#0F8A56]/50"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Chat & Response Body */}
              <div className="space-y-4 bg-white p-5 sm:p-6">
                {/* User Query Bubble */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#0B5A3C] px-4 py-3 text-white shadow-xs">
                    <p className="font-sans text-[13.5px] leading-snug">
                      {current.query}
                    </p>
                  </div>
                </div>

                {/* AI Response Panel */}
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E6F7EE] text-[#0F8A56]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-[#E5EFEA] bg-[#F9FCFA] p-4">
                    {isGenerating ? (
                      <div
                        className="flex items-center gap-2 py-6"
                        aria-live="polite"
                      >
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F8A56]" />
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F8A56] [animation-delay:120ms]" />
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F8A56] [animation-delay:240ms]" />
                        <span className="ml-1 font-sans text-[12px] text-[#526066]">
                          Fetching school summary…
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-3.5 transition-opacity duration-300">
                        <p className="font-sans text-[13.5px] font-medium text-[#111816]">
                          {current.responseIntro}
                        </p>

                        {/* Structured ERP Summary Cards */}
                        <div className="grid grid-cols-3 gap-2.5">
                          {current.stats.map((stat) => (
                            <div
                              key={stat.label}
                              className="rounded-xl border border-[#E2ECE6] bg-white px-3 py-2.5"
                            >
                              <p className="font-sans text-[10.5px] text-[#64748B]">
                                {stat.label}
                              </p>
                              <p className="mt-0.5 font-heading text-[13.5px] font-bold text-[#0F8A56]">
                                {stat.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5 pt-1 text-[#526066]">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#0F8A56]"
                            aria-hidden="true"
                          />
                          <span className="font-sans text-[11px]">
                            {current.footnote}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Read-only Prompt Bar (clearly non-live demonstration) */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2ECE6] bg-[#FAFDFB] px-4 py-2.5">
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <Lock className="h-3.5 w-3.5 text-[#0F8A56]" aria-hidden="true" />
                    <span className="font-sans text-[12.5px]">
                      Ask anything about your school… (Coming Soon)
                    </span>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6F7EE] text-[#0F8A56]">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 4 Concise AI Capabilities */}
          <div className="lg:col-span-5">
            <div className="space-y-4">
              {AI_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#E3EFE8] bg-white p-4.5 shadow-[0_4px_16px_rgba(0,42,32,0.03)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#0F8A56]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[16px] font-bold leading-snug text-[#111816]">
                        {cap.title}
                      </h3>
                      <p className="mt-1 font-sans text-[13.5px] leading-relaxed text-[#526066]">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
