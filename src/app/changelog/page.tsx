import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, History, Info } from "lucide-react";
import { CHANGELOG_ENTRIES } from "@/config/resources-data";

export const metadata: Metadata = {
  title: "Changelog — Release Timeline | SkoolMantra",
  description:
    "Chronological release timeline, version labels, and platform updates for SkoolMantra.",
};

export default function ChangelogPage() {
  return (
    <div className="w-full bg-white">
      <section className="w-full bg-white pt-16 sm:pt-20 pb-12">
        <div className="mx-auto w-full max-w-[920px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <History className="h-3.5 w-3.5 text-[#3E897E]" />
            Changelog
          </p>
          <h1 className="mx-auto mt-5 max-w-[760px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Release timeline &amp;{" "}
            <span className="text-[#86868B]">updates.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Every verified improvement, module update, and AI enhancement
            shipped to SkoolMantra. Also see{" "}
            <Link href="/whats-new" className="text-[#3E897E] underline">
              What&apos;s new
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[820px] px-4 sm:px-6 md:px-8">
          <div className="mb-8 flex items-start gap-2.5 rounded-[16px] border border-[#E5E7EB] bg-white px-4 py-3.5 text-[13.5px] text-[#59595E]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3E897E]" />
            <span>
              Unconfirmed historical version numbers and dates are marked as
              placeholders until verified against SkoolMantra&apos;s release
              log.
            </span>
          </div>

          <div className="space-y-6">
            {CHANGELOG_ENTRIES.map((entry) => (
              <Link
                key={entry.slug}
                href={`/changelog/${entry.slug}`}
                className="group block rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all hover:border-[#3E897E]/40"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  {entry.version && (
                    <span className="rounded-full bg-[#1D1D1F] px-3 py-0.5 font-mono text-[12px] font-medium text-white">
                      {entry.version}
                    </span>
                  )}
                  <span className="rounded-full bg-[#E6F4F1] px-3 py-0.5 text-[12px] font-semibold text-[#2F7A6F]">
                    {entry.category}
                  </span>
                  <span className="font-sans text-[13px] text-[#86868B]">
                    {entry.dateLabel}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-[22px] font-bold text-[#1D1D1F]">
                  {entry.title}
                </h2>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-[#59595E]">
                  {entry.summary}
                </p>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                  View release details
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
