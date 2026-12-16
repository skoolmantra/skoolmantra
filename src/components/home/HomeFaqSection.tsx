"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface HomeFaqItem {
  id: string;
  q: string;
  a: string;
}

const LEFT_FAQS: HomeFaqItem[] = [
  {
    id: "join-early-access",
    q: "How can my school join Early Access?",
    a: "Click 'Get Free Early Access' anywhere on our website and share your school name, principal or owner name, mobile number, and city. Our team will connect with you directly to guide you through Early Access.",
  },
  {
    id: "is-early-access-free",
    q: "Is Early Access free?",
    a: "Yes. Requesting and joining the SkoolMantra School OS Early Access programme is free. Our team will walk you through how Early Access works for your school before you make any commitment.",
  },
  {
    id: "who-can-request",
    q: "Who can request Early Access?",
    a: "School owners, principals, directors, trustees, and authorised school administrators from CBSE, ICSE, IB, Cambridge, and State Board schools can request Early Access.",
  },
  {
    id: "get-started-school-os",
    q: "How do we get started with School OS?",
    a: "Once you submit an Early Access request, our team connects with you to understand your school's workflows, discuss data migration and setup, and help plan a smooth transition.",
  },
];

const RIGHT_FAQS: HomeFaqItem[] = [
  {
    id: "contact-team",
    q: "How can we contact the SkoolMantra team?",
    a: "You can submit the Early Access form, message us on WhatsApp at +91 93356 19629, or write to us at hello@skoolmantra.com.",
  },
  {
    id: "manage-all-operations",
    q: "Can SkoolMantra manage all school operations?",
    a: "Yes. SkoolMantra includes 42 connected modules covering admissions, attendance, timetables, exams, fee collection, payroll, transport, library, hostel and parent communication.",
  },
  {
    id: "migrate-existing-data",
    q: "Can we migrate our existing school data?",
    a: "Yes. Our team assists with transferring your existing student, staff and fee records into SkoolMantra. The exact process depends on your current software and data format.",
  },
  {
    id: "mobile-apps",
    q: "Does SkoolMantra provide mobile apps for parents and teachers?",
    a: "Yes. SkoolMantra includes dedicated mobile app experiences for Parents, Teachers, Students and Admins, with mobile store releases rolling out soon.",
  },
];

function FaqRow({
  item,
  isOpen,
  onToggle,
}: {
  item: HomeFaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `home-faq-panel-${item.id}`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-white transition-colors duration-200",
        isOpen
          ? "border-[#0F8A56]/40 shadow-[0_8px_24px_rgba(0,42,32,0.05)]"
          : "border-[#E3EFE8] hover:border-[#CBE6D8]"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left font-heading text-[16px] font-bold leading-snug text-[#111816] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F8A56] focus-visible:ring-inset"
      >
        <span>{item.q}</span>
        <span
          aria-hidden="true"
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
            isOpen
              ? "bg-[#0F8A56] text-white"
              : "bg-[#F2F7F4] text-[#4B5563]"
          )}
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        className={cn(
          "grid transition-all duration-200 ease-out motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="Everything You Need to Know Before Getting Started."
      className="w-full border-t border-[#E3F1EA] bg-[#F7FBF9] py-16 sm:py-20 lg:py-22"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-[5%]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F1D21]">
            Everything You Need to Know{" "}
            <span className="text-[#0F8A56]">Before Getting Started.</span>
          </h2>
          <p className="mx-auto mt-3.5 max-w-[580px] font-sans text-[15px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
            Find answers to common questions about SkoolMantra, its features and
            getting started.
          </p>
        </div>

        {/* Balanced Two-Column FAQ Layout on Desktop, Single-Column on Mobile/Tablet */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          <div className="flex flex-col gap-4">
            {LEFT_FAQS.map((item) => (
              <FaqRow
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {RIGHT_FAQS.map((item) => (
              <FaqRow
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
