import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPETITORS, getCompetitorBySlug } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: `from-${c.slug}` }));
}

function parseCompetitorFromSlug(slug: string) {
  if (!slug.startsWith("from-")) return undefined;
  return getCompetitorBySlug(slug.slice(5));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comp = parseCompetitorFromSlug(slug);
  if (!comp) return { title: "Migration Guide Not Found — SkoolMantra" };
  return {
    title: `Switch from ${comp.name} to SkoolMantra`,
    description: `Step-by-step migration guide and data checklist for moving your school from ${comp.name} to SkoolMantra.`,
  };
}

const DATA_CHECKLIST = [
  "Student master directory (admission numbers, classes, sections, DOB)",
  "Parent / guardian contact records",
  "Active academic session fee structures & pending balances",
  "Staff directory, roles, and department assignments",
  "Transport routes and hostel allocations (where applicable)",
];

export default async function SwitchFromCompetitorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = parseCompetitorFromSlug(slug);
  if (!comp) notFound();

  const faqs = [
    {
      q: `What export formats from ${comp.name} are supported?`,
      a: `Standard CSV or Excel exports from ${comp.name} can be mapped into SkoolMantra during data preparation and validation.`,
    },
    {
      q: "Can we verify our data before teachers and parents log in?",
      a: "Yes. Your administrative team reviews a staging environment to confirm student counts, sections, and fee balances before go-live.",
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-12 sm:pt-16 pb-14">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <Link
            href="/switch"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#59595E] hover:text-[#1D1D1F]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Migration Guides
          </Link>
          <h1 className="mt-5 font-heading text-4xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Switch from {comp.name}{" "}
            <span className="text-[#86868B]">to SkoolMantra.</span>
          </h1>
          <p className="mt-4 max-w-[680px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            A structured migration path to move your student records, fee
            ledgers, and staff workflows from {comp.name} without disrupting
            daily school operations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-6 py-3 text-[15px] font-medium !text-white hover:bg-[#327268]"
            >
              Plan Your Migration
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/vs/${comp.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Compare SkoolMantra vs {comp.name}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Data Checklist */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
            What we migrate from {comp.name}
          </h2>
          <div className="mt-6 rounded-[24px] border border-[#E5E7EB] bg-white p-7 space-y-4">
            {DATA_CHECKLIST.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3E897E]" />
                <p className="font-sans text-[15px] text-[#1D1D1F]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What changes after switching */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
            What changes after you go live
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {comp.whatChanges.map((change) => (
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

      {/* 4. FAQs */}
      <CompareFaqCard
        heading={`Switching from ${comp.name} — FAQs`}
        faqs={faqs}
      />

      {/* 5. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            Ready to move from {comp.name}?
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a demo to review your data export and timeline with our
            onboarding team.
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
