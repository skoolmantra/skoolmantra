"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronRight,
  Database,
  GraduationCap,
  Handshake,
  IndianRupee,
  Languages,
  Laptop,
  Layers,
  Lock,
  Mail,
  MapPin,
  Phone,
  Presentation,
  Puzzle,
  Rocket,
} from "lucide-react";
import { AboutHero } from "@/components/about/AboutHero";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
import { cn } from "@/lib/utils";

function useInView(threshold = 0.14) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const BELIEFS = [
  {
    icon: Layers,
    title: "Simple wins.",
    body: "If a teacher needs training to use it, we haven't finished building it.",
  },
  {
    icon: Building2,
    title: "Built for Indian schools.",
    body: "Designed around the way Indian schools actually work.",
  },
  {
    icon: Handshake,
    title: "Earn every renewal.",
    body: "Easy exit, full data back. We'd rather be chosen again than locked in.",
  },
];

const HOW_WE_WORK = [
  {
    num: "1",
    icon: Laptop,
    title: "See it live.",
    body: "A 30-minute demo on the real product. Ask anything, we'll show it.",
  },
  {
    num: "2",
    icon: Database,
    title: "We move everything.",
    body: "Students, staff, fees and marks — moved safely and verified by your team.",
  },
  {
    num: "3",
    icon: Rocket,
    title: "Go live, in writing.",
    body: "Your go-live milestones are agreed upfront, with staff training and support.",
  },
];

const NEVER_DO = [
  { icon: IndianRupee, label: "No setup fee." },
  { icon: Database, label: "No migration charge." },
  { icon: Puzzle, label: "No paid add-ons." },
  { icon: Presentation, label: "No slide-deck demos." },
  { icon: Lock, label: "No holding your data." },
];

const WHO_WE_SERVE = [
  {
    icon: GraduationCap,
    title: "Boards",
    items: ["CBSE", "ICSE / ISC", "IB", "Cambridge", "NIOS", "All State boards"],
  },
  {
    icon: Building2,
    title: "Schools",
    items: [
      "Day schools",
      "Boarding",
      "International",
      "Budget private",
      "Groups & trusts",
    ],
  },
  {
    icon: Languages,
    title: "Languages",
    items: ["English", "हिन्दी", "Regional languages (TBD)"],
  },
];

const ABOUT_FAQS = [
  {
    q: "Who is behind SkoolMantra?",
    a: "SkoolMantra is built by a dedicated product and engineering team focused on creating calm, modern, AI-powered school management software for Indian institutions.",
  },
  {
    q: "Is SkoolMantra made only for Indian schools?",
    a: "SkoolMantra is designed first for Indian schools and boards (CBSE, ICSE/ISC, State Boards, IB, Cambridge, NIOS), and also supports international campuses.",
  },
  {
    q: "How many modules does SkoolMantra offer?",
    a: "SkoolMantra covers admissions, student records, attendance, fees, examinations, timetables, HR & payroll, transport, hostel, library, communication, and SkoolMantra AI in one connected OS.",
  },
  {
    q: "Which boards do you support?",
    a: "We support CBSE, ICSE / ISC, IB, Cambridge, NIOS, and Indian State boards with configurable academic and grading structures.",
  },
  {
    q: "How do we move from our current software?",
    a: "Our onboarding team guides you through exporting student, staff, and fee data from your existing ERP or spreadsheets, validating every record before go-live.",
  },
  {
    q: "What happens to our data if we stop using it?",
    a: "Your school always owns its data. You can export your records cleanly in standard formats whenever you need.",
  },
];

export function AboutPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const storyReveal = useInView(0.14);
  const beliefReveal = useInView(0.14);
  const workReveal = useInView(0.14);
  const commitReveal = useInView(0.14);
  const serveReveal = useInView(0.14);
  const bottomReveal = useInView(0.14);

  return (
    <div className="w-full bg-white overflow-x-clip">
      {/* Section 1: Hero */}
      <AboutHero />

      {/* Section 2: OUR STORY — Why we started SkoolMantra. */}
      <section className="w-full bg-white py-14 sm:py-18 lg:py-20">
        <div
          ref={storyReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            storyReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Campus Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#E5EAE8] bg-[#F5F7F6] shadow-[0_12px_32px_rgba(0,42,32,0.08)]">
                <Image
                  src="/images/about-school-campus.jpg"
                  alt="Modern Indian school campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Story Copy */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E6E52]">
                OUR STORY
              </span>
              <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
                Why we started SkoolMantra.
              </h2>
              <p className="mt-4 font-sans text-[15.5px] sm:text-[16px] leading-relaxed text-[#4B5563]">
                Most school software was built years ago, for a very different
                time. Schools still manage critical work on registers,
                spreadsheets and disconnected tools.
              </p>
              <p className="mt-3.5 font-sans text-[15.5px] sm:text-[16px] leading-relaxed text-[#4B5563]">
                We believed schools deserved a modern, practical and truly
                connected platform. That&apos;s why we built SkoolMantra — a
                complete school management platform designed for the real needs
                of Indian schools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: OUR BELIEF — What we believe. */}
      <section className="w-full bg-white pb-16 sm:pb-20">
        <div
          ref={beliefReveal.ref}
          className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8"
        >
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E6E52]">
              OUR BELIEF
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
              What we believe.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BELIEFS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    transitionDelay: beliefReveal.inView ? `${idx * 90}ms` : "0ms",
                  }}
                  className={cn(
                    "group flex h-full items-start gap-4 rounded-[20px] border border-[#E5EAE8] bg-[#FAFDFB] p-6 shadow-[0_4px_18px_rgba(0,42,32,0.03)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F7657]/40 hover:bg-white hover:shadow-[0_12px_28px_rgba(0,42,32,0.07)] motion-reduce:transition-none",
                    beliefReveal.inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  )}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E3F3EC] text-[#0F7657] transition-colors duration-200 group-hover:bg-[#0F7657] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-[18px] font-bold text-[#141918]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: GETTING STARTED — How we work. */}
      <section className="w-full bg-[#EBF6F1] border-y border-[#DCECE4] py-16 sm:py-20">
        <div
          ref={workReveal.ref}
          className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8"
        >
          <div className="text-center">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E6E52] shadow-2xs">
              GETTING STARTED
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
              How we work.
            </h2>
            <p className="mt-2 font-sans text-[15px] text-[#4B5563]">
              A simple, clear journey from demo to go-live.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-stretch gap-5 lg:flex-row lg:items-stretch lg:gap-4">
            {HOW_WE_WORK.map((step, idx) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.num}>
                  <div
                    style={{
                      transitionDelay: workReveal.inView ? `${idx * 100}ms` : "0ms",
                    }}
                    className={cn(
                      "relative flex-1 rounded-[20px] border border-[#DCECE4] bg-white p-6 shadow-[0_6px_22px_rgba(0,42,32,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F7657]/40 hover:shadow-[0_14px_30px_rgba(0,42,32,0.08)] motion-reduce:transition-none",
                      workReveal.inView
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    )}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F7657] font-heading text-[13px] font-bold text-white">
                        {step.num}
                      </span>
                      <Icon
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#0F7657]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-heading text-[17.5px] font-bold text-[#141918]">
                          {step.title}
                        </h3>
                        <p className="mt-1 font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </div>
                  {idx < HOW_WE_WORK.length - 1 && (
                    <div className="hidden lg:flex items-center">
                      <ArrowRight
                        className="h-5 w-5 shrink-0 text-[#0F7657]/60"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: OUR COMMITMENT — What we'll never do. */}
      <section className="w-full bg-white py-16 sm:py-20">
        <div
          ref={commitReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            commitReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E6E52]">
                OUR COMMITMENT
              </span>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
                What we&apos;ll never do.
              </h2>
              <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                Schools have been oversold before. So here&apos;s our promise,
                written into every agreement.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#EAEAEA] rounded-[20px] border border-[#E5EAE8] bg-[#FAFDFB]">
                {NEVER_DO.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center justify-center p-5 text-center"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3F3EC] text-[#0F7657]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-3 font-heading text-[14px] font-bold leading-snug text-[#141918]">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: WHO WE SERVE — Every board. Every kind of school. */}
      <section className="w-full bg-[#EBF6F1] border-y border-[#DCECE4] py-16 sm:py-20">
        <div
          ref={serveReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            serveReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E6E52] shadow-2xs">
                WHO WE SERVE
              </span>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
                Every board. Every kind of school.
              </h2>
              <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                From a metro CBSE school to a district-town state-board school —
                same problems, same SkoolMantra.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {WHO_WE_SERVE.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.title}
                    className="rounded-[20px] border border-[#DCECE4] bg-white p-5 shadow-[0_4px_16px_rgba(0,42,32,0.03)]"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className="h-4 w-4 text-[#0F7657]"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-[16px] font-bold text-[#141918]">
                        {group.title}
                      </h3>
                    </div>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-[#E5EAE8] bg-[#F8FAF9] px-3 py-1 font-sans text-[12px] font-medium text-[#374151]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Bottom Split — Come Say Hello + Questions About Us */}
      <section className="w-full bg-white py-16 sm:py-20">
        <div
          ref={bottomReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            bottomReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Dark Forest Green Conversation Card */}
            <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0A4635] to-[#062E23] p-7 sm:p-9 text-white lg:col-span-6 flex flex-col justify-between">
              {/* Subtle Asterisk Watermark */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-6 h-12 w-12 opacity-20"
              >
                <path
                  d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
                  stroke="#16C784"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>

              <div>
                <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#A7E6CE]">
                  COME SAY HELLO
                </span>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] !text-white">
                  Let&apos;s start a conversation.
                </h2>
                <p className="mt-3 max-w-[440px] font-sans text-[14.5px] leading-relaxed text-[#C2D6CE]">
                  Whether you are exploring SkoolMantra for your school or have
                  any questions, we&apos;re here to help.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center border-t border-white/10 pt-6">
                {/* Contact Details */}
                <div className="sm:col-span-7 space-y-2.5 font-sans text-[13.5px] text-[#E6F2ED]">
                  <a
                    href="mailto:hello@skoolmantra.com"
                    className="flex items-center gap-2.5 hover:text-[#16C784] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#16C784]" aria-hidden="true" />
                    <span>hello@skoolmantra.com</span>
                  </a>
                  <a
                    href="tel:+919335619629"
                    className="flex items-center gap-2.5 hover:text-[#16C784] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#16C784]" aria-hidden="true" />
                    <span>+91 93356 19629</span>
                  </a>
                  <div className="flex items-center gap-2.5 text-[#C2D6CE]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#16C784]"
                      aria-hidden="true"
                    />
                    <span className="text-[13.5px] leading-snug">India</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="sm:col-span-5 sm:border-l sm:border-white/15 sm:pl-5 flex flex-col gap-3">
                  <RequestEarlyAccessButton
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 font-sans text-[13.5px] font-semibold text-[#073528] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EBF6F1] whitespace-nowrap cursor-pointer"
                  >
                    <span>Request Early Access</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </RequestEarlyAccessButton>
                  <a
                    href="https://wa.me/919335619629"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-sans text-[13px] font-medium text-[#C2D6CE] hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#16C784]" />
                    <span>Or WhatsApp us</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right FAQs Card */}
            <div className="rounded-[24px] border border-[#E5EAE8] bg-white p-7 sm:p-8 shadow-[0_6px_24px_rgba(0,42,32,0.04)] lg:col-span-6">
              <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E6E52]">
                FAQS
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141918]">
                Questions about us.
              </h2>

              <div className="mt-5 divide-y divide-[#EFEFEF]">
                {ABOUT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left font-sans text-[14.5px] font-semibold text-[#141918] cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-200",
                            isOpen
                              ? "rotate-180 text-[#0F7657]"
                              : "text-[#6B7280]"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className={cn(
                          "grid transition-all duration-200 ease-out motion-reduce:transition-none",
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-3.5 font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
