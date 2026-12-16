"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Layers,
  Link2,
  Sparkles,
} from "lucide-react";

interface AiCarouselCard {
  num: string;
  category: string;
  headline: string;
  description: string;
  bgClass: string;
  badgeClass: string;
  visual: React.ReactNode;
}

const AI_CARDS: AiCarouselCard[] = [
  {
    num: "01",
    category: "Ask AI",
    headline: "Ask Anything. Know Everything.",
    description:
      "Get instant answers about your students, fees, attendance and more.",
    bgClass: "bg-gradient-to-b from-[#FDF1E6] to-[#F7DEC8]",
    badgeClass: "bg-white/75 text-[#9A5B2C]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm space-y-2.5">
        <div className="flex justify-end">
          <span className="rounded-xl rounded-tr-sm bg-[#202124] px-3 py-1.5 font-sans text-[11px] text-white">
            Absent students in Class 8?
          </span>
        </div>
        <div className="flex items-start gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E8F5F1] text-[#176D5D]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="rounded-xl bg-[#F7F9F8] px-3 py-2 font-sans text-[11px] text-[#202124]">
            <strong>4 students</strong> absent today (96.2% present).
          </div>
        </div>
      </div>
    ),
  },
  {
    num: "02",
    category: "AI Actions",
    headline: "One Message. Work Gets Done.",
    description:
      "Turn simple instructions into real school management actions.",
    bgClass: "bg-gradient-to-b from-[#EAF3FE] to-[#CFE3FB]",
    badgeClass: "bg-white/75 text-[#255C99]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm">
        <p className="font-sans text-[10.5px] font-semibold text-[#5F6368]">
          Approval Required
        </p>
        <p className="mt-1 font-heading text-[12.5px] font-bold text-[#202124]">
          Send Term 2 fee reminder to 42 parents
        </p>
        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-full border border-[#E5E7EB] px-3 py-1 font-sans text-[10.5px] font-medium text-[#5F6368]">
            Cancel
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#269B83] px-3 py-1 font-sans text-[10.5px] font-semibold text-white">
            <Check className="h-3 w-3" aria-hidden="true" />
            Approve
          </span>
        </div>
      </div>
    ),
  },
  {
    num: "03",
    category: "Smart Reports",
    headline: "Your Reports. Ready in Seconds.",
    description:
      "Generate meaningful school reports with simple prompts.",
    bgClass: "bg-gradient-to-b from-[#E7F8EF] to-[#C8EBD9]",
    badgeClass: "bg-white/75 text-[#176D5D]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm">
        <div className="flex items-end gap-1.5 h-12 px-1">
          {[45, 70, 58, 90, 82].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#176D5D] to-[#269B83]"
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F5F1] px-2.5 py-1 font-sans text-[10.5px] font-semibold text-[#176D5D]">
            <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
            Excel
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#FCE8EC] px-2.5 py-1 font-sans text-[10.5px] font-semibold text-[#A63A50]">
            <FileText className="h-3 w-3" aria-hidden="true" />
            PDF
          </span>
        </div>
      </div>
    ),
  },
  {
    num: "04",
    category: "Visual Intelligence",
    headline: "See Your Data Come to Life.",
    description:
      "Turn school information into clear charts, profiles and insights.",
    bgClass: "bg-gradient-to-b from-[#F2ECFD] to-[#DDD0F8]",
    badgeClass: "bg-white/75 text-[#5B3E96]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="font-heading text-[12px] font-bold text-[#202124]">
            Class 10-A Snapshot
          </span>
          <span className="font-sans text-[10.5px] font-semibold text-[#269B83]">
            94% Avg
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[
            { l: "Attendance", v: "96%" },
            { l: "Exams", v: "88%" },
            { l: "Fees", v: "Paid" },
          ].map((b) => (
            <div
              key={b.l}
              className="rounded-lg bg-[#F7F9F8] p-2 text-center"
            >
              <p className="font-sans text-[9.5px] text-[#5F6368]">{b.l}</p>
              <p className="font-heading text-[12px] font-bold text-[#202124]">
                {b.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "05",
    category: "Smart Computation",
    headline: "Real Numbers. Reliable Answers.",
    description:
      "Get accurate calculations backed by your school data.",
    bgClass: "bg-gradient-to-b from-[#FDECF2] to-[#F6CEDC]",
    badgeClass: "bg-white/75 text-[#9E3958]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm space-y-2">
        <div className="flex items-center justify-between font-sans text-[11px]">
          <span className="text-[#5F6368]">Collected (Term 2)</span>
          <span className="font-semibold text-[#202124]">₹48,20,000</span>
        </div>
        <div className="flex items-center justify-between font-sans text-[11px]">
          <span className="text-[#5F6368]">Pending Dues</span>
          <span className="font-semibold text-[#9E3958]">₹3,40,000</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3E6EB]">
          <div className="h-full w-[93%] rounded-full bg-[#269B83]" />
        </div>
      </div>
    ),
  },
  {
    num: "06",
    category: "AI Skills",
    headline: "Teach AI Once. Use It Anytime.",
    description:
      "Create reusable AI workflows for everyday school tasks.",
    bgClass: "bg-gradient-to-b from-[#E6F8F7] to-[#C8EAE8]",
    badgeClass: "bg-white/75 text-[#176D5D]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm space-y-2">
        {[
          "Weekly Fee Defaulters List",
          "Morning Absentee Summary",
          "Term Report Card Check",
        ].map((skill) => (
          <div
            key={skill}
            className="flex items-center justify-between rounded-lg bg-[#F7F9F8] px-2.5 py-1.5 font-sans text-[10.5px] font-medium text-[#202124]"
          >
            <span className="truncate">{skill}</span>
            <span className="text-[#269B83] font-semibold">Run</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "07",
    category: "School Knowledge",
    headline: "AI That Knows Your School.",
    description:
      "Get contextual guidance across your school management platform.",
    bgClass: "bg-gradient-to-b from-[#FDF6E4] to-[#F6E6BE]",
    badgeClass: "bg-white/75 text-[#8A6116]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          {["Students", "Fees", "Academics", "Examinations"].map((mod) => (
            <div
              key={mod}
              className="flex items-center gap-1.5 rounded-lg bg-[#FAF8F2] px-2.5 py-2 font-sans text-[11px] font-semibold text-[#202124]"
            >
              <Layers className="h-3 w-3 text-[#269B83]" aria-hidden="true" />
              <span>{mod}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "08",
    category: "AI Automation",
    headline: "Set It Once. Let AI Handle the Rest.",
    description:
      "Schedule recurring tasks and simplify routine work.",
    bgClass: "bg-gradient-to-b from-[#F1ECFC] to-[#D8CCF6]",
    badgeClass: "bg-white/75 text-[#563A94]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F5F1] text-[#176D5D]">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-heading text-[12px] font-bold text-[#202124]">
              Weekly Principal Digest
            </p>
            <p className="font-sans text-[10.5px] text-[#5F6368]">
              Every Monday · 8:00 AM
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    num: "09",
    category: "Connected AI",
    headline: "One AI. Connected to Your World.",
    description:
      "Bring your favourite tools and services into one workflow.",
    bgClass: "bg-gradient-to-b from-[#E6F4FD] to-[#C8E4F8]",
    badgeClass: "bg-white/75 text-[#1B5E8A]",
    visual: (
      <div className="rounded-2xl border border-black/5 bg-white/95 p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          {["Drive", "Gmail", "Tally"].map((app) => (
            <span
              key={app}
              className="flex-1 rounded-lg bg-[#F5F9FC] py-2 text-center font-sans text-[10.5px] font-semibold text-[#202124]"
            >
              {app}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 font-sans text-[10.5px] font-semibold text-[#176D5D]">
          <Link2 className="h-3.5 w-3.5 text-[#269B83]" aria-hidden="true" />
          <span>Connected to SkoolMantra AI</span>
        </div>
      </div>
    ),
  },
];

export function HomeAiShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollByCard = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 380;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === "right" && el.scrollLeft >= maxScroll - 16) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === "left" && el.scrollLeft <= 16) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollBy({
        left: direction === "right" ? cardWidth : -cardWidth,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      scrollByCard("right");
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      aria-label="SkoolMantra AI — 9 Feature Carousel"
      className="w-full bg-[#FFFFFF] border-t border-[#EAEAEA] py-16 sm:py-22 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[5%]">
        {/* Header Row: Left Title + Top-Right Circular Arrows */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4EAE2] bg-[#E8F5F1] px-3.5 py-1 font-sans text-[12.5px] font-semibold text-[#176D5D]">
              <Sparkles
                className="h-3.5 w-3.5 text-[#269B83]"
                aria-hidden="true"
              />
              <span>SkoolMantra AI</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-[#202124]">
              India&apos;s smartest school AI.
            </h2>
          </div>

          {/* Circular Previous / Next Arrow Buttons */}
          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollByCard("left")}
              aria-label="Previous AI feature"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EAE8] bg-white text-[#202124] shadow-2xs transition-colors hover:border-[#269B83] hover:bg-[#E8F5F1] hover:text-[#176D5D] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("right")}
              aria-label="Next AI feature"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EAE8] bg-white text-[#202124] shadow-2xs transition-colors hover:border-[#269B83] hover:bg-[#E8F5F1] hover:text-[#176D5D] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Track (3 cards + subtle 4th preview on desktop, 1 card on mobile) */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="mt-10 flex gap-5 overflow-x-auto overflow-y-hidden pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {AI_CARDS.map((card) => (
            <article
              key={card.num}
              className={`snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[calc((100%-40px)/3.18)] flex flex-col justify-between rounded-[26px] border border-black/[0.04] p-6 sm:p-7 shadow-[0_8px_28px_rgba(0,0,0,0.04)] transition-transform duration-200 hover:-translate-y-0.5 ${card.bgClass}`}
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11.5px] font-semibold ${card.badgeClass}`}
                >
                  <span>{card.num}</span>
                  <span aria-hidden="true">·</span>
                  <span>{card.category}</span>
                </span>

                <h3 className="mt-4 font-heading text-[22px] sm:text-[23px] font-bold leading-snug tracking-[-0.02em] text-[#202124]">
                  {card.headline}
                </h3>

                <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#424245]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">{card.visual}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
