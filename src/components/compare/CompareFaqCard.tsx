"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
}

export function CompareFaqCard({
  heading,
  faqs,
}: {
  heading: string;
  faqs: FaqItem[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 md:px-8">
        <h2 className="text-center font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
          {heading}
        </h2>

        <div className="mt-9 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] divide-y divide-[#EFEFEF]">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left font-heading text-[16px] font-bold text-[#1D1D1F] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                      isOpen
                        ? "bg-[#1D1D1F] text-white"
                        : "bg-[#F5F5F7] text-[#59595E]"
                    )}
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 sm:px-7 pb-5 font-sans text-[14.5px] leading-relaxed text-[#59595E]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
