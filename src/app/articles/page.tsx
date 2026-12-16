import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { ARTICLES } from "@/config/resources-data";
import { ResourceListingClient } from "@/components/resources/ResourceListingClient";

export const metadata: Metadata = {
  title: "Articles — School Operations & AI Insights | SkoolMantra",
  description:
    "Insights on school operations, fee management, ERP migration, and human-in-the-loop AI for Indian schools.",
};

export default function ArticlesPage() {
  return (
    <div className="w-full bg-white">
      <section className="w-full bg-white pt-16 sm:pt-20 pb-12">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <FileText className="h-3.5 w-3.5 text-[#3E897E]" />
            Articles
          </p>
          <h1 className="mx-auto mt-5 max-w-[800px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Notes on running{" "}
            <span className="text-[#86868B]">calmer schools.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Practical articles for school leaders, administrators, and academic
            coordinators.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          <ResourceListingClient
            items={ARTICLES}
            basePath="/articles"
            ctaLabel="Read article"
          />
        </div>
      </section>

      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            See SkoolMantra in action.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a live demo with your school team.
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
