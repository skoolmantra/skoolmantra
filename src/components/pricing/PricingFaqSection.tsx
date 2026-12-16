"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Coins,
  Database,
  Gift,
  GraduationCap,
  Headset,
  Layers,
  MessageCircle,
  MessageCircleQuestion,
  Rocket,
  Users,
} from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const LEFT_FAQS: FaqItem[] = [
  {
    id: "pricing-work",
    icon: Coins,
    question: "How does SkoolMantra pricing work?",
    answer:
      "SkoolMantra uses simple, transparent per-student pricing. In India, it is ₹10 per student/month or ₹99 per student/year — and your first 100 students are completely free. For international schools, pricing is $9 per student/year. Custom pricing is also available for large schools and multi-school groups.",
  },
  {
    id: "first-100-free",
    icon: Gift,
    question: "Are the first 100 students really free?",
    answer:
      "Yes. Your first 100 students are 100% free on India plans with full access to all 42 modules and all five mobile apps. If your school has 100 or fewer students, you pay ₹0. If you have more than 100 students, you only pay for the additional students above 100.",
  },
  {
    id: "monthly-vs-yearly",
    icon: CalendarDays,
    question: "What's the difference between monthly and yearly billing?",
    answer:
      "Both monthly (₹10 per student/month) and yearly (₹99 per student/year) plans include the exact same full platform access — all 42 modules and all five mobile apps. Choosing yearly billing saves you 17% compared to paying monthly.",
  },
  {
    id: "student-strength",
    icon: Users,
    question: "What happens when student strength increases?",
    answer:
      "Your plan scales seamlessly as your school grows. Your first 100 students remain free, and additional students are billed at the same transparent per-student rate with no hidden upgrades or module locks.",
  },
  {
    id: "all-42-modules",
    icon: Layers,
    question: "Are all 42 modules included?",
    answer:
      "Yes. Every plan includes all 42 core modules — covering admissions, attendance, exams, fees, payroll, transport, library, communication and more — along with all five mobile apps for Admins, Teachers, Parents, Students and Drivers.",
  },
];

const RIGHT_FAQS: FaqItem[] = [
  {
    id: "migrate-data",
    icon: Database,
    question: "Can I migrate data from my existing software?",
    answer:
      "Yes. We help you migrate your existing student records, staff details, classes and fee structures from your previous school software or spreadsheets to SkoolMantra at ₹0 migration cost.",
  },
  {
    id: "setup-training-support",
    icon: GraduationCap,
    question: "Are setup, training and support free?",
    answer:
      "Yes. Complete school account setup, configuration, team onboarding training and ongoing support are all included at no extra cost.",
  },
  {
    id: "whatsapp-sms-pg",
    icon: MessageCircle,
    question: "Are WhatsApp, SMS and payment gateway charges included?",
    answer:
      "Third-party WhatsApp, SMS and payment gateway charges are billed separately at actual provider rates. Everything is clearly disclosed upfront with no hidden markups from SkoolMantra.",
  },
  {
    id: "custom-pricing",
    icon: Building2,
    question: "Do you offer custom pricing for large school groups?",
    answer:
      "Yes. We offer flexible custom pricing tailored for large campuses, educational trusts and multi-school groups. Reach out to our team for a custom quotation.",
  },
  {
    id: "get-started",
    icon: Rocket,
    question: "How can I get started?",
    answer:
      "Simply book a personalised demo or chat with our team on WhatsApp. We will walk you through SkoolMantra, set up your school account, migrate your data and help you go live quickly.",
  },
];

function FaqAccordionCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = item.icon;

  return (
    <div
      className={`overflow-hidden rounded-[18px] border bg-white transition-all duration-200 ${
        isOpen
          ? "border-[#9EE2B6] shadow-[0_8px_24px_rgba(10,158,62,0.08)]"
          : "border-[#E5E7EB] shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:border-[#CBEED7]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF9EE] text-[#0A9E3E]">
            <Icon className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="font-heading text-[16px] font-bold leading-snug text-[#0F172A] sm:text-[16.5px]">
            {item.question}
          </span>
        </div>

        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#334155] transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#0A9E3E]" : ""
          }`}
          strokeWidth={2.2}
        />
      </button>

      <div
        className={`grid transition-all duration-200 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pl-[74px] font-sans text-[14.5px] leading-relaxed text-[#475569]">
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="pricing-faq"
      className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Mint Background Curves matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[340px] w-[340px] rounded-full bg-gradient-to-bl from-[#E3F8EA]/80 via-[#EEFBF2]/45 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[300px] w-[380px] rounded-full bg-gradient-to-tr from-[#DCF7E6]/80 via-[#EEFBF2]/45 to-transparent blur-2xl"
      />

      <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F8EE] px-4 py-1.5 text-[13.5px] font-semibold text-[#0A6E31]">
            <MessageCircleQuestion
              className="h-4 w-4 text-[#0A9E3E]"
              strokeWidth={2.2}
            />
            <span>Frequently Asked Questions</span>
          </div>

          <div className="relative mt-4 inline-block">
            <h2 className="font-heading text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] sm:text-[44px] lg:text-[48px]">
              Questions? <span className="text-[#0A9E3E]">Answers.</span>
            </h2>

            {/* Subtle 3-line Green Burst Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              fill="none"
              className="pointer-events-none absolute -right-9 -top-5 hidden h-9 w-9 text-[#0A9E3E] md:block"
            >
              <path
                d="M8 14L12 4"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M16 19L26 12"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M19 27L30 25"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-3 font-sans text-[15.5px] text-[#334155] sm:text-[17px]">
            Everything you need to know about SkoolMantra pricing, plans and
            getting started.
          </p>
        </div>

        {/* Two-Column FAQ Accordion Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            {LEFT_FAQS.map((item) => (
              <FaqAccordionCard
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            {RIGHT_FAQS.map((item) => (
              <FaqAccordionCard
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </div>
        </div>

        {/* Bottom Support CTA Banner */}
        <div className="mt-10 rounded-[24px] border border-[#DCF3E3] bg-[#EFFBF2] px-6 py-6 shadow-[0_10px_28px_rgba(10,158,62,0.06)] sm:px-8 sm:py-7">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4 sm:gap-5">
              <Headset
                className="h-11 w-11 shrink-0 text-[#0A9E3E]"
                strokeWidth={2}
              />
              <div className="hidden h-12 w-px shrink-0 bg-[#CBE9D3] sm:block" />
              <div>
                <h3 className="font-heading text-[22px] font-extrabold leading-tight text-[#0A5A28] sm:text-[26px]">
                  Still have a question?
                </h3>
                <p className="mt-1 font-sans text-[14.5px] text-[#1E293B] sm:text-[15.5px]">
                  Our team is here to help you choose the right plan for your
                  school.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/919335619629"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#FFFFFF" }}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0A9E3E] to-[#067A2E] px-7 font-sans text-[15px] font-semibold !text-white shadow-[0_6px_18px_rgba(10,158,62,0.28)] transition-all hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
              <span>Chat with Our Team</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
