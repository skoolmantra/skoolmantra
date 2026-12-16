import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { COMPETITORS, getCompetitorBySlug } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ competitor: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>;
}): Promise<Metadata> {
  const { competitor } = await params;
  const item = getCompetitorBySlug(competitor);
  if (!item) return { title: "Comparison Not Found — SkoolMantra" };
  return {
    title: `${item.title} — SkoolMantra`,
    description: item.summary,
  };
}

const FEATURE_ROWS = [
  {
    feature: "Unified School OS (Students, Fees, Attendance, Exams)",
    skoolmantra: "Included in one connected workspace",
    competitor: "[Pending verification]",
  },
  {
    feature: "Built-in AI Assistant (Queries, Excel & PDF exports)",
    skoolmantra: "Included with human-in-the-loop approvals",
    competitor: "[Pending verification]",
  },
  {
    feature: "Modern Web & Mobile Experience",
    skoolmantra: "Consistent responsive UI across desktop, tablet & mobile",
    competitor: "[Pending verification]",
  },
  {
    feature: "Role-Based Access & Institutional Governance",
    skoolmantra: "Granular permissions by role, campus & academic session",
    competitor: "[Pending verification]",
  },
  {
    feature: "Data Migration & Onboarding Support",
    skoolmantra: "Structured extraction, validation & pre-go-live checks",
    competitor: "[Pending verification]",
  },
];

export default async function CompetitorComparisonPage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  const item = getCompetitorBySlug(competitor);
  if (!item) notFound();

  const faqs = [
    {
      q: `Can we migrate our existing data from ${item.name} to SkoolMantra?`,
      a: `Yes. Our onboarding process supports structured migration of student records, fee structures, and staff profiles from ${item.name}. Visit our dedicated migration guide for the step-by-step checklist.`,
    },
    {
      q: `How does SkoolMantra pricing compare with ${item.name}?`,
      a: "Final SkoolMantra pricing is confirmed during your live demo based on student strength and selected modules. Third-party vendor pricing is not published here until verified.",
    },
    {
      q: "Will our teachers need weeks of training?",
      a: "SkoolMantra is designed to feel calm and intuitive from day one, with guided role-based onboarding for teachers, office staff, and administrators.",
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-12 sm:pt-16 pb-14">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#59595E] hover:text-[#1D1D1F]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Comparisons
          </Link>

          <h1 className="mt-5 font-heading text-4xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            {item.title}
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
              href={`/switch/from-${item.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Switch from {item.name}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Why schools consider switching */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
            Why schools consider switching from {item.name}
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {item.whySwitch.map((reason) => (
              <div
                key={reason}
                className="rounded-[20px] border border-[#E5E7EB] bg-white p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#3E897E]" />
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#1D1D1F]">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Side-by-side feature comparison */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
            Side-by-side feature comparison
          </h2>
          <p className="mt-2 flex items-center gap-2 font-sans text-[13.5px] text-[#6E6E73]">
            <Info className="h-4 w-4 shrink-0 text-[#3E897E]" />
            Third-party capabilities marked [Pending verification] are kept
            neutral until verified against current vendor documentation.
          </p>

          <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E5E7EB] bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F5F5F7]">
                  <th className="px-6 py-4 font-heading text-[14px] font-bold text-[#1D1D1F]">
                    Capability
                  </th>
                  <th className="px-6 py-4 font-heading text-[14px] font-bold text-[#2F7A6F]">
                    SkoolMantra
                  </th>
                  <th className="px-6 py-4 font-heading text-[14px] font-bold text-[#59595E]">
                    {item.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEF]">
                {FEATURE_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-sans text-[14.5px] font-medium text-[#1D1D1F]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 font-sans text-[14.5px] text-[#1D1D1F]">
                      {row.skoolmantra}
                    </td>
                    <td className="px-6 py-4 font-sans text-[14px] text-[#6E6E73]">
                      {row.competitor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Pricing & Setup / Migration Comparison */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-7">
            <h2 className="font-heading text-2xl font-bold text-[#1D1D1F]">
              Pricing comparison
            </h2>
            <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#59595E]">
              SkoolMantra pricing: <strong className="text-[#1D1D1F]">TBD</strong>{" "}
              (confirmed during demo based on student count and modules).{" "}
              {item.name} pricing:{" "}
              <strong className="text-[#1D1D1F]">[Pending verification]</strong>.
            </p>
            <Link
              href="/pricing"
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E]"
            >
              View SkoolMantra Pricing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-7">
            <h2 className="font-heading text-2xl font-bold text-[#1D1D1F]">
              Setup &amp; migration comparison
            </h2>
            <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#59595E]">
              Switching from {item.name} follows a structured 5-stage process:
              data export, data preparation &amp; validation, pre-go-live
              verification, staff onboarding, and controlled go-live.
            </p>
            <Link
              href={`/switch/from-${item.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E]"
            >
              Read {item.name} Migration Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. What changes after switching */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
            What changes after switching to SkoolMantra
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {item.whatChanges.map((change) => (
              <div
                key={change}
                className="rounded-[20px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6"
              >
                <p className="font-sans text-[15px] leading-relaxed text-[#1D1D1F]">
                  {change}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <CompareFaqCard
        heading={`${item.title} — FAQs`}
        faqs={faqs}
      />

      {/* 7. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            Ready to compare SkoolMantra live?
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Schedule a walkthrough tailored to your school&apos;s current{" "}
            {item.name} setup.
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
