import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { SCHOOL_TYPES } from "@/config/compare-data";
import { CompareFaqCard } from "@/components/compare/CompareFaqCard";

export const metadata: Metadata = {
  title: "School ERP by School Type — SkoolMantra",
  description:
    "Discover how SkoolMantra powers Day Schools, Boarding & Residential Schools, International Schools, and Multi-campus Groups.",
};

const TYPE_FAQS = [
  {
    q: "Can we enable only the modules our school type needs?",
    a: "Yes. SkoolMantra is modular—day schools can focus on attendance, transport, and fees, while residential campuses can also activate hostel and health modules.",
  },
  {
    q: "Does SkoolMantra support multi-branch schools under one trust?",
    a: "Yes. Role-based access and centralized reporting allow trustees and directors to oversee multiple campuses from one operating system.",
  },
];

export default function BySchoolTypePage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-16 sm:pt-20 pb-14">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <Building2 className="h-3.5 w-3.5 text-[#3E897E]" />
            By School Type
          </p>
          <h1 className="mx-auto mt-5 max-w-[820px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Tailored for{" "}
            <span className="text-[#86868B]">every kind of campus.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Whether you run a K–12 day school, residential campus, international
            school, or multi-branch trust, SkoolMantra adapts cleanly to your
            operations.
          </p>
        </div>
      </section>

      {/* 2. School Types Grid */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SCHOOL_TYPES.map((st) => (
              <Link
                key={st.slug}
                href={`/by-school-type/${st.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-7 transition-all hover:border-[#3E897E]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[11.5px] font-semibold text-[#2F7A6F]">
                    School Type
                  </span>
                  <h2 className="mt-4 font-heading text-[22px] font-bold text-[#1D1D1F]">
                    {st.name}
                  </h2>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-[#59595E]">
                    {st.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                  Explore workflows
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FAQs */}
      <CompareFaqCard heading="School Type FAQs" faqs={TYPE_FAQS} />

      {/* 4. CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            See SkoolMantra built around your campus.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Schedule a live demo tailored to your school&apos;s structure.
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
