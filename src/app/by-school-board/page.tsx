import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SCHOOL_BOARDS } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export const metadata: Metadata = {
  title: "School ERP by School Board — SkoolMantra",
  description:
    "Explore how SkoolMantra supports CBSE, ICSE/ISC, IB, IGCSE/Cambridge, NIOS, State Boards, and Madrasa & Minority institutions.",
};

const BOARD_FAQS = [
  {
    q: "Can a single school or group run multiple boards on SkoolMantra?",
    a: "Yes. Academic structures, subjects, and grading configurations can be set up cleanly across wings or campuses.",
  },
  {
    q: "Are board-specific report card and TC templates customizable?",
    a: "Yes. Templates are configured during onboarding and verified against your school's official board format before go-live.",
  },
];

export default function BySchoolBoardPage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-16 sm:pt-20 pb-14">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <BookOpen className="h-3.5 w-3.5 text-[#3E897E]" />
            By School Board
          </p>
          <h1 className="mx-auto mt-5 max-w-[820px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Built for{" "}
            <span className="text-[#86868B]">every Indian &amp; international board.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Select your affiliation below to see how SkoolMantra adapts
            academics, assessments, certificates, and daily workflows to your
            board.
          </p>
        </div>
      </section>

      {/* 2. Board Grid */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCHOOL_BOARDS.map((board) => (
              <Link
                key={board.slug}
                href={`/by-school-board/${board.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-7 transition-all hover:border-[#3E897E]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[11.5px] font-semibold text-[#2F7A6F]">
                    {board.shortName}
                  </span>
                  <h2 className="mt-4 font-heading text-[21px] font-bold text-[#1D1D1F]">
                    SkoolMantra for {board.name}
                  </h2>
                  <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#59595E]">
                    {board.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                  Explore {board.shortName} workflows
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FAQs */}
      <CompareFaqCard heading="School Board FAQs" faqs={BOARD_FAQS} />

      {/* 4. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            See SkoolMantra configured for your board.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a live demo with our team to review assessments, certificates,
            and daily operations.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-7 py-3.5 text-[15px] font-medium !text-white hover:bg-[#327268]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
