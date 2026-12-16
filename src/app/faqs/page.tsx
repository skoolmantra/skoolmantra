import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { FaqsPageClient } from "@/components/resources/FaqsPageClient";

export const metadata: Metadata = {
  title: "FAQs — Frequently Asked Questions | SkoolMantra",
  description:
    "Answers to common questions about SkoolMantra School OS, modules, AI safety, migration, and pricing.",
};

export default function FaqsPage() {
  return (
    <div className="w-full bg-white">
      <section className="w-full bg-white pt-16 sm:pt-20 pb-12">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <HelpCircle className="h-3.5 w-3.5 text-[#3E897E]" />
            FAQs
          </p>
          <h1 className="mx-auto mt-5 max-w-[780px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Frequently asked{" "}
            <span className="text-[#86868B]">questions.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Everything principals, administrators, and teachers ask before
            moving to SkoolMantra.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <FaqsPageClient />
        </div>
      </section>

      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            Still have a question?
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a live demo and ask our team anything about your school&apos;s
            setup.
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
