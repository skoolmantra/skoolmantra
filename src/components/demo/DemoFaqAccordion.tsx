"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const DEMO_FAQS = [
  {
    q: "What will be shown in the demo?",
    a: "A practical walkthrough of the modules and workflows relevant to your school's needs and priorities.",
  },
  {
    q: "How long does the demo take?",
    a: "A typical live walkthrough takes around 30 minutes, with time for your team's questions.",
  },
  {
    q: "Is it suitable for our board or curriculum?",
    a: "Yes. SkoolMantra supports CBSE, ICSE / ISC, State Boards, IB, IGCSE, and multi-campus institutions.",
  },
  {
    q: "Do we need to install anything for the demo?",
    a: "No installation is required. You can join the live screen-share session directly from any browser or phone.",
  },
  {
    q: "Can we see the demo with our team (principal, admin, etc.)?",
    a: "Yes. We encourage principals, directors, trustees, coordinators, and accounts staff to join together.",
  },
];

export function DemoFaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {DEMO_FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.q}
            className={cn(
              "rounded-2xl border transition-colors",
              isOpen
                ? "border-[#CBE7DA] bg-[#EBF7F1]"
                : "border-[#EAEAEA] bg-white shadow-2xs"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-heading text-[16px] font-bold text-[#111816] cursor-pointer"
            >
              <span>{faq.q}</span>
              {isOpen ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[#0F8A64]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[#6B7280]" />
              )}
            </button>
            {isOpen && (
              <div className="px-6 pb-4 font-sans text-[14.5px] leading-relaxed text-[#374151]">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
