"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const TESTIMONIAL_SLOTS = [
  { role: "Director", note: "Automated fee reminders & instant visibility." },
  { role: "School Owner", note: "Asks for approval before every change." },
  { role: "Exam Coordinator", note: "Report cards finished cleanly on time." },
  { role: "Principal", note: "Parents notified automatically every morning." },
  { role: "Founder", note: "Check fees and attendance from phone anywhere." },
  { role: "Admin Head", note: "Admission enquiries tracked without spreadsheets." },
];

const SCHOOL_STRIP = [
  "CBSE Schools",
  "ICSE Schools",
  "IB World Schools",
  "IGCSE Campuses",
  "State Board Schools",
  "Residential Campuses",
];

const AI_FAQS = [
  {
    q: "What can I ask SkoolMantra AI?",
    a: "Ask about daily attendance, pending fees, exam results, timetables, or staff records in plain language.",
  },
  {
    q: "Can it do work, or only answer?",
    a: "It can both answer questions and prepare actions—like drafting notices, generating Excel/PDF reports, or updating records—with your approval.",
  },
  {
    q: "Will it change anything without asking me?",
    a: "Never. Every action requires your explicit approval before anything is sent or modified.",
  },
  {
    q: "Do I need to type in English?",
    a: "No. You can ask in English, Hindi, or Hinglish naturally.",
  },
  {
    q: "My staff is not very technical. Can they use it?",
    a: "Yes. If your staff can send a WhatsApp message, they can use SkoolMantra AI.",
  },
  {
    q: "Can a teacher see fee or salary data?",
    a: "No. SkoolMantra AI strictly follows your school's role-based permissions.",
  },
  {
    q: "Is our school data safe?",
    a: "Yes. Your school's data stays private, is never used to train external models, and every action is logged.",
  },
  {
    q: "Which AI is behind it?",
    a: "SkoolMantra AI is built on modern frontier AI models connected securely to your School OS.",
  },
  {
    q: "Can I use it inside ChatGPT or Claude?",
    a: "Yes, through a secure MCP connection using the same role permissions and approval safeguards.",
  },
  {
    q: "Does it cost extra?",
    a: "Contact our team during your free demo for exact plan details.",
  },
];

export function AiClosingAndFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Section 5: Mid-Page CTA (#f5f5f7) */}
      <section className="w-full bg-[#F5F5F7] border-y border-[#E5E5EA] py-16 sm:py-20 lg:py-24 text-center">
        <Container size="2xl">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F]">
              Run your school just by asking.
            </h2>
            <p className="mt-4 font-sans text-base sm:text-lg text-[#59595E]">
              See SkoolMantra AI answer, act and report on a live school in your
              free demo.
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

      {/* Section 6: Loved by principals. Trusted by owners. (#ffffff) */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <Container size="2xl">
          <h2 className="text-center font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Loved by principals.{" "}
            <span className="text-[#86868B]">Trusted by owners.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIAL_SLOTS.map((item) => (
              <div
                key={item.role}
                className="rounded-[24px] border border-[#E5E7EB] bg-[#FAFAFB] p-6"
              >
                <p className="font-sans text-[14.5px] leading-relaxed text-[#1D1D1F]">
                  &ldquo;{item.note}&rdquo;
                </p>
                <p className="mt-4 font-sans text-xs font-semibold text-[#6E6E73]">
                  {item.role} · SkoolMantra School Partner (Placeholder)
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 7: Smart schools choose SkoolMantra. (#f5f5f7) */}
      <section className="w-full bg-[#F5F5F7] border-y border-[#E5E5EA] py-14 text-center">
        <Container size="2xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
            Smart schools{" "}
            <span className="text-[#86868B]">choose SkoolMantra.</span>
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {SCHOOL_STRIP.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 font-sans text-[13px] font-medium text-[#6E6E73]"
              >
                {item}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 8: Questions about SkoolMantra AI. (#ffffff) */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 md:px-8">
          <h2 className="text-center font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Questions about SkoolMantra AI.
          </h2>

          <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] divide-y divide-[#EFEFEF]">
            {AI_FAQS.map((faq, idx) => {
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
