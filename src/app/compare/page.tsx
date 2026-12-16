import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  GitCompare,
  Sparkles,
  RefreshCw,
  BookOpen,
  Building2,
} from "lucide-react";
import { COMPETITORS } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export const metadata: Metadata = {
  title: "Compare School ERP — SkoolMantra",
  description:
    "Compare SkoolMantra School OS side by side against traditional school ERPs, spreadsheets, and registers.",
};

const COMPARE_FAQS = [
  {
    q: "How are these school ERP comparisons compiled?",
    a: "Each comparison page highlights SkoolMantra's verified School OS capabilities alongside clearly marked placeholders where third-party vendor capabilities or pricing require live verification during your evaluation.",
  },
  {
    q: "Can we see SkoolMantra live before deciding to switch?",
    a: "Yes. Book a guided walkthrough on our Demo page to review your school's exact workflows—admissions, fees, attendance, examinations, and SkoolMantra AI.",
  },
  {
    q: "Can we migrate existing student and fee data from our current ERP?",
    a: "Yes. We follow a structured data extraction, validation, and verification process before go-live. Visit our Switch to SkoolMantra section for ERP-specific migration checklists.",
  },
];

export default function ComparePage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-16 sm:pt-20 pb-14 sm:pb-16">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium tracking-wide text-[#59595E]">
            <GitCompare className="h-3.5 w-3.5 text-[#3E897E]" />
            Compare School ERP
          </p>
          <h1 className="mx-auto mt-5 max-w-[820px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Compare SkoolMantra{" "}
            <span className="text-[#86868B]">with your current system.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] font-sans text-[16px] sm:text-[17px] leading-relaxed text-[#59595E]">
            Explore side-by-side comparisons across traditional school ERPs,
            spreadsheets, and paper registers—plus guides by school board and
            school type.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-6 py-3 text-[15px] font-medium !text-white transition-colors hover:bg-[#327268]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/switch"
              className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-[15px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
            >
              Switch to SkoolMantra
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Competitor Comparison Grid */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <div className="max-w-[680px]">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
              SkoolMantra vs other ERPs
            </h2>
            <p className="mt-3 font-sans text-[15.5px] leading-relaxed text-[#59595E]">
              Select any platform below to view a structured comparison covering
              daily workflows, AI capabilities, setup, and migration.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETITORS.map((comp) => (
              <Link
                key={comp.slug}
                href={`/vs/${comp.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all hover:border-[#3E897E]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[11.5px] font-semibold text-[#2F7A6F]">
                    Comparison
                  </span>
                  <h3 className="mt-4 font-heading text-[21px] font-bold tracking-[-0.015em] text-[#1D1D1F]">
                    {comp.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#59595E]">
                    {comp.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                  View comparison
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Explore More Compare Sections */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Explore by your school&apos;s needs
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/why-skoolmantra"
              className="group rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6 transition-all hover:bg-white hover:border-[#3E897E]/40"
            >
              <Sparkles className="h-5 w-5 text-[#3E897E]" />
              <h3 className="mt-4 font-heading text-[18px] font-bold text-[#1D1D1F]">
                Why SkoolMantra
              </h3>
              <p className="mt-2 font-sans text-[14px] text-[#59595E]">
                How one unified AI-powered School OS replaces fragmented tools.
              </p>
            </Link>
            <Link
              href="/switch"
              className="group rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6 transition-all hover:bg-white hover:border-[#3E897E]/40"
            >
              <RefreshCw className="h-5 w-5 text-[#3E897E]" />
              <h3 className="mt-4 font-heading text-[18px] font-bold text-[#1D1D1F]">
                Switch to SkoolMantra
              </h3>
              <p className="mt-2 font-sans text-[14px] text-[#59595E]">
                Step-by-step migration checklists from your existing ERP.
              </p>
            </Link>
            <Link
              href="/by-school-board"
              className="group rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6 transition-all hover:bg-white hover:border-[#3E897E]/40"
            >
              <BookOpen className="h-5 w-5 text-[#3E897E]" />
              <h3 className="mt-4 font-heading text-[18px] font-bold text-[#1D1D1F]">
                By School Board
              </h3>
              <p className="mt-2 font-sans text-[14px] text-[#59595E]">
                CBSE, ICSE/ISC, IB, IGCSE, NIOS, State Boards, and more.
              </p>
            </Link>
            <Link
              href="/by-school-type"
              className="group rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6 transition-all hover:bg-white hover:border-[#3E897E]/40"
            >
              <Building2 className="h-5 w-5 text-[#3E897E]" />
              <h3 className="mt-4 font-heading text-[18px] font-bold text-[#1D1D1F]">
                By School Type
              </h3>
              <p className="mt-2 font-sans text-[14px] text-[#59595E]">
                Day schools, boarding campuses, international schools, and groups.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <CompareFaqCard heading="Comparison FAQs" faqs={COMPARE_FAQS} />

      {/* 5. Closing CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[780px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            See SkoolMantra live for your school.
          </h2>
          <p className="mt-3 font-sans text-[16px] text-[#59595E]">
            Walk through your exact workflows with our team and compare
            firsthand.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-7 py-3.5 text-[15px] font-medium !text-white transition-colors hover:bg-[#327268]"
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
