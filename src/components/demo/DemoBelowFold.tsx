"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    num: "1",
    active: false,
    title: "Book a time.",
    body: "Fill the short form and pick a slot that suits you.",
    caption: "Takes 1 minute",
  },
  {
    num: "2",
    active: false,
    title: "We confirm.",
    body: "Your Google Meet link on WhatsApp, or a visit to your school.",
    caption: "Within 5 minutes",
  },
  {
    num: "3",
    active: true,
    title: "See it live.",
    body: "Fees, attendance, exams and SkoolMantra AI. Ask anything.",
    caption: "30 minutes",
  },
];

const SCHOOL_BOARDS_STRIP = [
  "CBSE Schools",
  "ICSE Schools",
  "IB World Schools",
  "IGCSE Campuses",
  "State Board Schools",
  "K–12 Day & Boarding",
];

const BEFORE_YOU_BOOK_FAQS = [
  {
    q: "Is the demo really free?",
    a: "Yes. No charge and no commitment. You only pay if you choose a plan later.",
  },
  {
    q: "How long does it take?",
    a: "30 minutes. We show you SkoolMantra live and answer your questions—no long slide decks.",
  },
  {
    q: "Can my team join?",
    a: "Yes. Principals, trustees, accounts heads, and coordinators are welcome to join the same call.",
  },
  {
    q: "What should we keep ready?",
    a: "Nothing at all. Just share your board and approximate student count so we can tailor the walkthrough.",
  },
  {
    q: "Do you support our board?",
    a: "Yes. SkoolMantra is built for CBSE, ICSE, IB, IGCSE, and Indian State Boards.",
  },
];

export function DemoBelowFold() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Section 2: Three steps. That’s it. (#f5f5f7) */}
      <section
        aria-labelledby="three-steps-heading"
        className="w-full bg-[#F5F5F7] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="three-steps-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]"
            >
              Three steps.{" "}
              <span className="text-[#86868B]">That&apos;s it.</span>
            </h2>
            <p className="mt-3 font-sans text-base sm:text-[17px] text-[#59595E]">
              From booking to seeing SkoolMantra live — usually the same day.
            </p>
          </div>

          {/* 3-Column Horizontal Step Timeline */}
          <div className="relative mt-12 sm:mt-14">
            {/* Connecting Horizontal Hairline (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-[16%] right-[16%] h-px bg-[#DFDFE4]"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col items-center text-center"
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full font-sans text-sm font-semibold",
                      step.active
                        ? "bg-[#3E897E] text-white shadow-xs"
                        : "bg-white text-[#1D1D1F] border border-[#E5E5EA] shadow-xs"
                    )}
                  >
                    {step.num}
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-[#1D1D1F]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[260px] font-sans text-[14px] leading-relaxed text-[#59595E]">
                    {step.body}
                  </p>
                  <span className="mt-3 font-sans text-[12px] font-medium text-[#6E6E73]">
                    {step.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Smart schools choose SkoolMantra. (#ffffff) */}
      <section
        aria-labelledby="smart-schools-heading"
        className="w-full bg-white py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8 text-center">
          <h2
            id="smart-schools-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]"
          >
            Smart schools{" "}
            <span className="text-[#86868B]">choose SkoolMantra.</span>
          </h2>
          <p className="mt-3 font-sans text-base sm:text-[17px] text-[#59595E]">
            Schools across India run on SkoolMantra, every single day.
          </p>

          {/* Monochrome School Ecosystem Strip (Honest placeholders — no fabricated school logos) */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {SCHOOL_BOARDS_STRIP.map((label) => (
              <div
                key={label}
                className="rounded-full border border-[#E5E7EB] bg-[#FAFAFB] px-5 py-2.5 font-sans text-[13.5px] font-medium text-[#6E6E73]"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Before you book. (#f5f5f7) */}
      <section
        aria-labelledby="before-you-book-heading"
        className="w-full bg-[#F5F5F7] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 md:px-8">
          <h2
            id="before-you-book-heading"
            className="text-center font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#1D1D1F]"
          >
            Before you book.
          </h2>

          {/* Single Centered White Rounded FAQ Card */}
          <div className="mt-9 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] divide-y divide-[#EFEFEF]">
            {BEFORE_YOU_BOOK_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left font-heading text-[16.5px] font-bold text-[#1D1D1F] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                        isOpen
                          ? "bg-[#1D1D1F] text-white"
                          : "bg-[#F5F5F7] text-[#59595E]"
                      )}
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-5 font-sans text-[14.5px] leading-relaxed text-[#59595E]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
