import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Layers, ShieldCheck, Users } from "lucide-react";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export const metadata: Metadata = {
  title: "Why SkoolMantra — School OS + AI",
  description:
    "Discover why modern schools choose SkoolMantra: one unified School OS with built-in AI, calm design, and structured onboarding.",
};

const PILLARS = [
  {
    icon: Layers,
    title: "One connected School OS",
    desc: "Admissions, student records, attendance, fees, examinations, HR, and parent communication share one database—enter a student once and every module stays in sync.",
  },
  {
    icon: Sparkles,
    title: "Built-in SkoolMantra AI",
    desc: "Ask plain-language questions, generate Excel and PDF reports in seconds, and draft parent notices—with human-in-the-loop approval before anything is sent.",
  },
  {
    icon: Users,
    title: "Designed for everyday adoption",
    desc: "Clean, calm screens built for teachers, office clerks, principals, and parents—reducing clicks and eliminating legacy ERP clutter.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based governance",
    desc: "Granular permissions scoped by role, campus, and academic session so every staff member sees only what they need.",
  },
];

const FAQS = [
  {
    q: "How is SkoolMantra different from a traditional school ERP?",
    a: "Traditional ERPs often bolt together separate modules with inconsistent interfaces. SkoolMantra is built from the ground up as a single unified School OS with native AI reporting and approvals.",
  },
  {
    q: "Does SkoolMantra work for our school board and campus size?",
    a: "Yes. SkoolMantra supports CBSE, ICSE/ISC, IB, IGCSE, NIOS, State Boards, and multi-campus groups. Explore our By School Board and By School Type guides for details.",
  },
];

export default function WhySkoolMantraPage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-16 sm:pt-20 pb-14">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            Why SkoolMantra
          </p>
          <h1 className="mx-auto mt-5 max-w-[820px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            School software that{" "}
            <span className="text-[#86868B]">stays out of your way.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            SkoolMantra brings every school department—academics, fees,
            attendance, examinations, and parent communication—into one calm,
            AI-powered operating system.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-6 py-3 text-[15px] font-medium !text-white hover:bg-[#327268]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Compare School ERPs
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Core Pillars */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Built around how schools actually run
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[24px] border border-[#E5E7EB] bg-white p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#2F7A6F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-[21px] font-bold text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-[#59595E]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FAQs */}
      <CompareFaqCard heading="Frequently Asked Questions" faqs={FAQS} />

      {/* 4. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            Experience SkoolMantra firsthand.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a live demo with your principal, coordinators, and accounts
            team.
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
