import Link from "next/link";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import type { ResourceItem } from "@/config/resources-data";

interface ResourceDetailLayoutProps {
  item: ResourceItem;
  backHref: string;
  backLabel: string;
  related: ResourceItem[];
  basePath: string;
}

export function ResourceDetailLayout({
  item,
  backHref,
  backLabel,
  related,
  basePath,
}: ResourceDetailLayoutProps) {
  return (
    <div className="w-full bg-white">
      {/* 1. Header */}
      <article className="mx-auto w-full max-w-[820px] px-4 sm:px-6 md:px-8 pt-12 sm:pt-16 pb-16">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#59595E] hover:text-[#1D1D1F]"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[12px] font-semibold text-[#2F7A6F]">
            {item.category}
          </span>
          {item.version && (
            <span className="inline-block rounded-full bg-[#F5F5F7] px-3 py-1 font-mono text-[12px] font-medium text-[#1D1D1F]">
              {item.version}
            </span>
          )}
          <span className="font-sans text-[13px] text-[#86868B]">
            {item.dateLabel}
            {item.readTime ? ` · ${item.readTime}` : ""}
          </span>
        </div>

        <h1 className="mt-4 font-heading text-3xl sm:text-4xl md:text-[44px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]">
          {item.title}
        </h1>
        <p className="mt-4 font-sans text-[17px] leading-relaxed text-[#59595E]">
          {item.summary}
        </p>

        {item.statusNote && (
          <div className="mt-6 flex items-start gap-2.5 rounded-[16px] border border-[#E5E7EB] bg-[#F5F5F7] px-4 py-3.5 text-[13.5px] text-[#59595E]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3E897E]" />
            <span>{item.statusNote}</span>
          </div>
        )}

        {/* Aspect-preserved media placeholder */}
        <div className="mt-8 flex aspect-[16/9] w-full items-center justify-center rounded-[24px] border border-dashed border-[#D2D2D7] bg-[#F5F5F7] px-6 text-center">
          <span className="font-sans text-[13.5px] text-[#6E6E73]">
            {item.mediaPlaceholder}
          </span>
        </div>

        {/* Content Sections */}
        <div className="mt-10 space-y-8">
          {item.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {sec.body.map((para) => (
                  <p
                    key={para}
                    className="font-sans text-[15.5px] leading-relaxed text-[#59595E]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      {/* 2. Related Items */}
      {related.length > 0 && (
        <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
          <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
              Related resources
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`${basePath}/${rel.slug}`}
                  className="group rounded-[22px] border border-[#E5E7EB] bg-white p-6 transition-all hover:border-[#3E897E]/40"
                >
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-[11px] font-semibold text-[#2F7A6F]">
                    {rel.category}
                  </span>
                  <h3 className="mt-3 font-heading text-[18px] font-bold text-[#1D1D1F]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] text-[#59595E]">
                    {rel.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Closing CTA */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1D1D1F]">
            See SkoolMantra live for your school.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] text-[#59595E]">
            Book a guided demo to explore every workflow with our team.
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
