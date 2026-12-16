import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import { COMPETITORS } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export const metadata: Metadata = {
  title: "Switch to SkoolMantra — Guided School ERP Migration",
  description:
    "Move from your current school ERP or Excel registers to SkoolMantra with a structured, verified migration process.",
};

const MIGRATION_STEPS = [
  {
    step: "01",
    title: "Data extraction",
    desc: "Export student directories, guardian contacts, staff lists, and fee structures from your existing ERP or spreadsheets.",
  },
  {
    step: "02",
    title: "Data preparation & validation",
    desc: "Clean duplicate entries, standardize class/section mappings, and verify fee ledger balances.",
  },
  {
    step: "03",
    title: "Verification before go-live",
    desc: "Your school office reviews a staging preview of student profiles and fee dues before switching over.",
  },
  {
    step: "04",
    title: "Staff onboarding",
    desc: "Role-based walkthroughs for teachers, accounts staff, and administrators.",
  },
  {
    step: "05",
    title: "Controlled go-live",
    desc: "Launch on your agreed academic schedule with dedicated onboarding support.",
  },
];

const SWITCH_FAQS = [
  {
    q: "How long does migrating to SkoolMantra take?",
    a: "Migration timelines depend on your current system's data export format and school size. A confirmed schedule is shared during your onboarding kickoff.",
  },
  {
    q: "Will we lose historical student or fee records?",
    a: "No. Every exported record is validated and reviewed by your school office before go-live.",
  },
  {
    q: "Can we switch mid-session?",
    a: "Yes. Schools can transition either at the start of a new academic year or mid-session after reconciling current fee balances.",
  },
];

export default function SwitchPage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-16 sm:pt-20 pb-14">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <RefreshCw className="h-3.5 w-3.5 text-[#3E897E]" />
            Switch to SkoolMantra
          </p>
          <h1 className="mx-auto mt-5 max-w-[820px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Switch without{" "}
            <span className="text-[#86868B]">disrupting your school.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Choose your current system below to view a step-by-step migration
            checklist for moving your school&apos;s data cleanly to SkoolMantra.
          </p>
        </div>
      </section>

      {/* 2. Current ERP Selector */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Select your current system
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETITORS.map((comp) => (
              <Link
                key={comp.slug}
                href={`/switch/from-${comp.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-7 transition-all hover:border-[#3E897E]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[11.5px] font-semibold text-[#2F7A6F]">
                    Migration Guide
                  </span>
                  <h3 className="mt-4 font-heading text-[21px] font-bold text-[#1D1D1F]">
                    Switch from {comp.name}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] text-[#59595E]">
                    Structured data checklist, validation steps, and onboarding
                    plan for schools moving from {comp.name}.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                  View migration guide
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 5-Step Migration Process */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            How migration works
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {MIGRATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[22px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6"
              >
                <span className="font-heading text-[13px] font-bold text-[#3E897E]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 font-heading text-[18px] font-bold text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#59595E]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <CompareFaqCard heading="Migration FAQs" faqs={SWITCH_FAQS} />

      {/* 5. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            Plan your school&apos;s switch with us.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Share your current system during a demo and we&apos;ll walk through
            your exact migration plan.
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
