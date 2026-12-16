"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const HOME_FAQS = [
  {
    q: "What is SkoolMantra?",
    a: "SkoolMantra is an all-in-one, AI-powered School Operating System built for Indian schools—connecting fees, admissions, attendance, examinations, transport, communication, and leadership insights.",
  },
  {
    q: "Is it made for Indian schools?",
    a: "Yes. Built for CBSE, ICSE, IB, IGCSE, and Indian State Boards with UPI fees, WhatsApp alerts, and Indian academic workflows.",
  },
  {
    q: "How long does it take to start?",
    a: "Most schools can see their live workspace in 30 minutes and begin onboarding smoothly with our team.",
  },
  {
    q: "Can I move data from my old software?",
    a: "Yes. We assist with migrating student profiles, fee structures, and academic records from Excel or legacy ERPs.",
  },
  {
    q: "How much does it cost?",
    a: "Transparent per-student pricing tailored to your school. Book a free demo for an exact quote.",
  },
  {
    q: "Can we try it before committing?",
    a: "Yes. Book a free live demo and explore SkoolMantra with zero obligation.",
  },
  {
    q: "What can SkoolMantra AI do?",
    a: "Answer operational questions, generate Excel & PDF reports, draft notices, and run scheduled summaries with human approval.",
  },
  {
    q: "What can I ask SkoolMantra AI?",
    a: "Ask about daily attendance, pending fees, exam trends, timetables, or staff records in plain language.",
  },
  {
    q: "Is my school’s data safe?",
    a: "Yes. Designed with role-based access control, OTP logins, and institutional data ownership.",
  },
  {
    q: "Is there a mobile app?",
    a: "Dedicated mobile experiences for principals, teachers, and parents are part of the SkoolMantra OS ecosystem.",
  },
];

export function HomeClosingAndFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Section 11: Urgency Closing CTA Banner */}
      <section className="w-full bg-[#F5F5F7] border-y border-[#E5E5EA] py-16 sm:py-20 lg:py-24">
        <Container size="2xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F]">
              Schools that wait,{" "}
              <span className="text-[#86868B]">fall behind.</span>
            </h2>
            <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed text-[#59595E]">
              Parents expect UPI fees, WhatsApp updates and instant answers.
              Schools around you are already switching.
            </p>
            <div className="mt-8">
              <Link
                href="/demo"
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#3E897E] px-8 font-sans text-[15px] font-medium !text-white shadow-xs transition-colors hover:bg-[#327268]"
              >
                Book a free demo
              </Link>
            </div>
            <p className="mt-4 font-sans text-[13px] font-medium text-[#59595E]">
              First month free · ₹0 setup
            </p>
          </div>
        </Container>
      </section>

      {/* Section 12: Homepage FAQ Accordion — Questions? Answers. */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 md:px-8">
          <h2 className="text-center font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Questions? <span className="text-[#86868B]">Answers.</span>
          </h2>

          <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] divide-y divide-[#EFEFEF]">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left font-heading text-[16px] font-bold text-[#1D1D1F] cursor-pointer"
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

          <p className="mt-8 text-center font-sans text-[14px] text-[#59595E]">
            Still have a question?{" "}
            <a
              href="https://wa.me/919335619629"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#3E897E] hover:underline"
            >
              Chat on WhatsApp
            </a>{" "}
            or call{" "}
            <a
              href="tel:+919335619629"
              className="font-semibold text-[#1D1D1F] hover:underline"
            >
              +91 93356 19629
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
