"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Sparkles, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";

const AI_CARDS = [
  {
    title: "Ask anything, get answers",
    description:
      "Ask about fees, attendance, exams or staff in simple words. Get answers in seconds.",
    bg: "bg-gradient-to-b from-[#F5E6D3] via-[#F7EFE4] to-[#F3E2CD]",
    preview: "How many students were absent today? → 47 students · 3.8%",
  },
  {
    title: "Get work done in one message",
    description:
      "Admit students, change timings, send reminders — it waits for your approval.",
    bg: "bg-gradient-to-b from-[#D7E6FA] via-[#E5EFFC] to-[#C8DDF8]",
    preview: "Admit Riya Sharma to Class 6-B · Cancel / Approve",
  },
  {
    title: "Excel & PDF reports in seconds",
    description:
      "Ask for any report and get a ready Excel or PDF file to download.",
    bg: "bg-gradient-to-b from-[#D5F0E3] via-[#E5F6EE] to-[#C6E8D8]",
    preview: "Fee_Defaulters.xlsx · 86 rows · 3 sheets · Download",
  },
  {
    title: "Custom blocks, not just text",
    description:
      "Profiles, charts, fee cards and timetables appear right in the chat.",
    bg: "bg-gradient-to-b from-[#E7DDF9] via-[#F0E9FC] to-[#DCD0F6]",
    preview: "Ananya Sharma · Attendance 94% · Last exam 86%",
  },
  {
    title: "Real computation, not guesses",
    description:
      "It runs real calculations on our servers, so every answer is exact.",
    bg: "bg-gradient-to-b from-[#F9EDC8] via-[#FBF3DC] to-[#F5E3B3]",
    preview: "Predict November fee collection · Computed in 1.7s",
  },
  {
    title: "Skills that work on their own",
    description:
      "Save any task as a skill and run it with one line or on a schedule.",
    bg: "bg-gradient-to-b from-[#F9DCE5] via-[#FCEAF0] to-[#F5CCD9]",
    preview: "5 saved skills · Weekly fee report · Absent student alerts",
  },
  {
    title: "Knows every corner of SkoolMantra",
    description:
      "Ask “how do I…” and get clear steps, with a button to the right page.",
    bg: "bg-gradient-to-b from-[#D4F0EE] via-[#E5F7F5] to-[#C4E8E5]",
    preview: "Create an exam · 3 steps · Open Examinations →",
  },
  {
    title: "Schedule it once, forget it",
    description:
      "Set it daily, weekly or monthly — it runs on time and sends you the result.",
    bg: "bg-gradient-to-b from-[#FBF0CC] via-[#FDF5DF] to-[#F7E6B5]",
    preview: "Weekly fee summary · Every Monday · 8:00 am",
  },
  {
    title: "Connect any app with MCP",
    description:
      "Link Drive, Gmail, Tally and more through MCP, and SkoolMantra AI can use them too.",
    bg: "bg-gradient-to-b from-[#DCE2FA] via-[#EAEFFC] to-[#CDD6F7]",
    preview: "Google Drive ↔ SkoolMantra · Connect",
  },
];

export function AiHeroAndShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "right" ? 384 : -384,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 overflow-x-clip">
      <Container size="2xl">
        {/* Centered Hero Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[62px] font-bold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">
            India&apos;s smartest school AI.
          </h1>
          <p className="mt-4 font-sans text-lg sm:text-[21px] text-[#59595E]">
            Ask anything. Get it done.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#3E897E] px-8 font-sans text-[15px] font-medium !text-white shadow-xs transition-colors hover:bg-[#327268]"
            >
              Book a free demo
            </Link>
            <span className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#6E6E73]">
              <Sparkles
                className="h-3.5 w-3.5 text-[#3E897E]"
                aria-hidden="true"
              />
              Powered by SkoolMantra AI
            </span>
          </div>
        </div>

        {/* Main AI Chat Window Preview */}
        <div className="mx-auto mt-12 max-w-4xl rounded-[28px] border border-[#E5E7EB] bg-[#F5F5F7] p-4 sm:p-6">
          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-5 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#EFEFEF] pb-4">
              <div className="flex items-center gap-2">
                <Sparkles
                  className="h-4 w-4 text-[#3E897E]"
                  aria-hidden="true"
                />
                <span className="font-heading text-base font-bold text-[#1D1D1F]">
                  SkoolMantra AI
                </span>
              </div>
              <span className="rounded-full bg-[#E6F4F1] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#2F7A6F]">
                Interface preview
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#1D1D1F] px-4 py-2.5 font-sans text-[13.5px] text-white">
                How much fee did we collect today? Also export Class 10
                defaulters to Excel.
              </div>
              <div className="rounded-2xl rounded-bl-sm border border-[#EFEFEF] bg-[#FAFAFB] p-4">
                <p className="font-sans text-[13.5px] text-[#1D1D1F]">
                  Today&apos;s fee collection is ready, along with your Excel
                  report for Class 10 pending dues.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4F1] px-3 py-1 font-sans text-xs font-medium text-[#2F7A6F]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Fee_Defaulters.xlsx ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-heading + Carousel Controls */}
        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            One AI.{" "}
            <span className="text-[#86868B]">Endless ways to help.</span>
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard("left")}
              aria-label="Scroll AI features left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5EA] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("right")}
              aria-label="Scroll AI features right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5EA] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      {/* Horizontal 9-Card AI Feature Carousel */}
      <div
        ref={scrollRef}
        className="mt-8 flex gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 md:px-8 lg:px-10 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {AI_CARDS.map((card) => (
          <article
            key={card.title}
            className="w-[300px] sm:w-[360px] shrink-0 snap-start flex flex-col rounded-[28px] border border-[#E5E7EB] bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
          >
            <div
              className={`${card.bg} flex h-[270px] sm:h-[290px] items-center justify-center rounded-[20px] p-5`}
            >
              <div className="w-full rounded-2xl bg-white/95 p-4 shadow-sm ring-1 ring-black/[0.05]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#3E897E]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>SkoolMantra AI</span>
                </div>
                <p className="mt-2 font-sans text-[13.5px] font-medium text-[#1D1D1F] leading-snug">
                  {card.preview}
                </p>
              </div>
            </div>
            <div className="px-2 pt-5 pb-2 text-center">
              <h3 className="font-heading text-[20px] font-bold tracking-[-0.015em] text-[#1D1D1F]">
                {card.title}
              </h3>
              <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#6E6E73]">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
