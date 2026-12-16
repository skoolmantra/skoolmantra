import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SCHOOL_BOARDS, getBoardBySlug } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export function generateStaticParams() {
  return SCHOOL_BOARDS.map((b) => ({ board: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ board: string }>;
}): Promise<Metadata> {
  const { board } = await params;
  const item = getBoardBySlug(board);
  if (!item) return { title: "School Board Not Found — SkoolMantra" };
  return {
    title: `SkoolMantra for ${item.name} Schools`,
    description: item.summary,
  };
}

export default async function SchoolBoardDetailPage({
  params,
}: {
  params: Promise<{ board: string }>;
}) {
  const { board } = await params;
  const item = getBoardBySlug(board);
  if (!item) notFound();

  const faqs = [
    {
      q: `Can SkoolMantra match our ${item.shortName} report card and certificate formats?`,
      a: `SkoolMantra supports configurable assessment structures and certificate templates. Board-specific formats are verified with your academic team during onboarding.`,
    },
    {
      q: "Are fees, attendance, and parent communication included?",
      a: "Yes. Every school gets unified student profiles connected directly to daily attendance, fee ledgers, digital receipts, and parent notices.",
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-12 sm:pt-16 pb-14">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <Link
            href="/by-school-board"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#59595E] hover:text-[#1D1D1F]"
          >
            <ArrowLeft className="h-4 w-4" />
            All School Boards
          </Link>
          <h1 className="mt-5 font-heading text-4xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            SkoolMantra for{" "}
            <span className="text-[#86868B]">{item.name}</span>
          </h1>
          <p className="mt-4 max-w-[680px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            {item.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-6 py-3 text-[15px] font-medium !text-white hover:bg-[#327268]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/modules"
              className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Explore All Modules
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Academic & Assessment Focus */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
            Academic &amp; assessment focus
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {item.academicFocus.map((point) => (
              <div
                key={point}
                className="rounded-[20px] border border-[#E5E7EB] bg-white p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#3E897E]" />
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#1D1D1F]">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Daily Workflows & Certificates */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-7">
            <h2 className="font-heading text-2xl font-bold text-[#1D1D1F]">
              Daily school workflows
            </h2>
            <ul className="mt-4 space-y-3">
              {item.workflows.map((wf) => (
                <li
                  key={wf}
                  className="flex items-start gap-2.5 font-sans text-[15px] text-[#1D1D1F]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3E897E]" />
                  <span>{wf}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-7">
            <h2 className="font-heading text-2xl font-bold text-[#1D1D1F]">
              Certificates &amp; records
            </h2>
            <ul className="mt-4 space-y-3">
              {item.certificates.map((cert) => (
                <li
                  key={cert}
                  className="flex items-start gap-2.5 font-sans text-[15px] text-[#1D1D1F]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3E897E]" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <CompareFaqCard
        heading={`${item.shortName} — Frequently Asked Questions`}
        faqs={faqs}
      />

      {/* 5. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            See SkoolMantra for {item.shortName} live.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a personalized walkthrough with our team.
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
