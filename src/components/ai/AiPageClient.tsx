"use client";

import React, { useEffect, useRef, useState } from "react";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
import {
  ArrowRight,
  BarChart3,
  BedDouble,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Globe,
  GraduationCap,
  Grid2x2,
  Home,
  Layers,
  Lock,
  MessageSquare,
  Rocket,
  Send,
  Settings,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

function useInView(threshold = 0.12) {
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
      { threshold, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function BrandMark({
  className,
  stroke = "#0F8A64",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke={stroke}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles =
    status === "In Development"
      ? "bg-[#FEF5E4] text-[#9A5B13] border-[#F6DFB3]"
      : status === "Coming Soon"
        ? "bg-[#ECF5FD] text-[#175994] border-[#CCE3F9]"
        : "bg-[#E8F7F0] text-[#0E5A42] border-[#CBEAD9]";

  const dot =
    status === "In Development"
      ? "bg-[#D9822B]"
      : status === "Coming Soon"
        ? "bg-[#2574B8]"
        : "bg-[#0F8A64]";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-sans text-[10.5px] font-semibold tracking-wide",
        styles
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} aria-hidden="true" />
      {status}
    </span>
  );
}

const WHATS_COMING_CARDS = [
  {
    icon: MessageSquare,
    title: "Ask & Get Answers",
    desc: "Ask about attendance, fees, exams or staff in simple language.",
    badge: "Planned",
    surface: "bg-gradient-to-b from-[#F4FBF7] to-white border-[#D6ECE1]",
    iconBg: "bg-[#0F8A64] text-white",
  },
  {
    icon: Zap,
    title: "Get Work Done",
    desc: "Admit students, send reminders and handle everyday tasks with AI.",
    badge: "In Development",
    surface: "bg-gradient-to-b from-[#FFFBF2] to-white border-[#F3E2C0]",
    iconBg: "bg-[#C97B16] text-white",
  },
  {
    icon: BarChart3,
    title: "Reports with AI",
    desc: "Generate fee, attendance and academic reports in seconds.",
    badge: "Coming Soon",
    surface: "bg-gradient-to-b from-[#F3F9FF] to-white border-[#D1E6FA]",
    iconBg: "bg-[#1D70B8] text-white",
  },
];

const MORE_CAPABILITIES = [
  {
    icon: BarChart3,
    title: "Data Insights & Analytics",
    desc: "Get useful insights from attendance, fees, exams and more.",
    badge: "Planned",
    iconBg: "bg-[#E8F7F0] text-[#0F8A64]",
  },
  {
    icon: Layers,
    title: "Saved Skills & Workflows",
    desc: "Save common tasks and run them with a single command.",
    badge: "In Development",
    iconBg: "bg-[#FEF5E4] text-[#B4781C]",
  },
  {
    icon: Calendar,
    title: "Scheduled Automation",
    desc: "Set reports and updates to run daily, weekly or monthly.",
    badge: "Planned",
    iconBg: "bg-[#ECF5FD] text-[#1D70B8]",
  },
  {
    icon: Grid2x2,
    title: "ERP Guidance",
    desc: "Get step-by-step help for any task in SkoolMantra.",
    badge: "Coming Soon",
    iconBg: "bg-[#F3EEFC] text-[#6D4CC2]",
  },
  {
    icon: Share2,
    title: "App Integrations",
    desc: "Connect tools like Google Drive, Gmail and more (via MCP).",
    badge: "In Development",
    iconBg: "bg-[#E8F7F0] text-[#0F8A64]",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Controlled",
    desc: "Role-based access, your approval for important actions and full audit trail.",
    badge: "Planned",
    iconBg: "bg-[#FDEEF2] text-[#C23B58]",
  },
];

const SCHOOL_BOARDS = [
  { icon: GraduationCap, label: "CBSE\nSchools" },
  { icon: BookOpen, label: "ICSE\nSchools" },
  { icon: Globe, label: "IB\nWorld Schools" },
  { icon: Layers, label: "IGCSE\nCampuses" },
  { icon: Building2, label: "State Board\nSchools" },
  { icon: BedDouble, label: "Residential\nCampuses" },
];

const AI_FAQS = [
  {
    q: "What can I ask SkoolMantra AI?",
    a: "You will be able to ask about daily attendance, pending fees, exam results, timetables, staff records and more — in simple, natural language.",
  },
  {
    q: "Can it do work, or only answer?",
    a: "SkoolMantra AI is being designed to both answer questions and prepare real actions—such as fee reminders, circulars, and reports—which always wait for your explicit approval.",
  },
  {
    q: "Will it change anything without asking me?",
    a: "No. Every important action uses a human-in-the-loop approval step so staff remain in complete control.",
  },
  {
    q: "Do I need to type in English?",
    a: "Natural, everyday language will be supported so teachers and administrators can ask questions comfortably without technical jargon.",
  },
  {
    q: "Is our school data safe?",
    a: "Yes. SkoolMantra AI is designed with strict role-based permissions, institutional data isolation, and a full activity audit trail.",
  },
];

export function AiPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroMounted, setHeroMounted] = useState(false);
  const [heroAiStage, setHeroAiStage] = useState<"typing" | "ready">("typing");
  const [approvedDemo, setApprovedDemo] = useState(true);

  const comingReveal = useInView(0.12);
  const moreReveal = useInView(0.12);
  const howReveal = useInView(0.14);
  const connectReveal = useInView(0.14);
  const privacyReveal = useInView(0.14);
  const boardsReveal = useInView(0.14);
  const faqReveal = useInView(0.14);
  const ctaReveal = useInView(0.14);

  useEffect(() => {
    setHeroMounted(true);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setHeroAiStage("ready");
      return;
    }

    const timer = setTimeout(() => setHeroAiStage("ready"), 850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full bg-white overflow-x-clip">
      <style>{`
        @keyframes aiFloatSlow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -6px, 0); }
        }
        @keyframes aiDashFlow {
          to { stroke-dashoffset: -28; }
        }
        @keyframes aiWaveDrift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-16px, 0, 0); }
        }
        .ai-float-laptop {
          animation: aiFloatSlow 6.5s ease-in-out infinite;
        }
        .ai-float-phone {
          animation: aiFloatSlow 5.5s ease-in-out 0.9s infinite;
        }
        .ai-dash-flow {
          stroke-dasharray: 6 8;
          animation: aiDashFlow 1.8s linear infinite;
        }
        .ai-wave-drift {
          animation: aiWaveDrift 10s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-float-laptop,
          .ai-float-phone,
          .ai-dash-flow,
          .ai-wave-drift {
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. Hero — Your School. One AI. Endless Possibilities. */}
      <section className="relative w-full bg-gradient-to-b from-[#F1FAF5] via-[#F7FCF9] to-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 h-[380px] w-[380px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(15,138,100,0.18) 0%, rgba(255,255,255,0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <div
                className={cn(
                  "flex flex-wrap items-center gap-2.5 transition-all duration-600 ease-out motion-reduce:transition-none",
                  heroMounted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                )}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEAD9] bg-[#E8F7F0] px-3.5 py-1 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  SkoolMantra AI
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5DFB5] bg-[#FEF5E4] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#9A5B13]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D9822B]" />
                  Coming Soon
                </span>
              </div>

              <h1
                className={cn(
                  "mt-5 font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816] transition-all duration-700 delay-75 ease-out motion-reduce:transition-none",
                  heroMounted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                )}
              >
                <span className="block">Your School. One AI.</span>
                <span className="block text-[#0F8A64]">
                  Endless Possibilities.
                </span>
              </h1>

              <p
                className={cn(
                  "mt-5 max-w-[490px] font-sans text-[16px] sm:text-[17px] leading-relaxed text-[#4B5563] transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
                  heroMounted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                )}
              >
                A smarter way to manage school operations is coming. SkoolMantra
                AI will help schools get answers, generate reports and simplify
                everyday tasks — all through natural language.
              </p>

              <div
                className={cn(
                  "mt-8 flex items-center transition-all duration-700 delay-200 ease-out motion-reduce:transition-none",
                  heroMounted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                )}
              >
                <RequestEarlyAccessButton
                  style={{ color: "#FFFFFF" }}
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#0B4E3B] px-8 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_26px_rgba(11,78,59,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083B2C] hover:shadow-[0_14px_30px_rgba(11,78,59,0.3)] cursor-pointer"
                >
                  <Bell
                    className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Request Early Access</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </RequestEarlyAccessButton>
              </div>
            </div>

            {/* Right: Sharper Realistic Laptop + Overlapping Phone AI Mockup */}
            <div className="lg:col-span-7">
              <div
                className={cn(
                  "relative mx-auto max-w-[640px] pb-6 pt-3 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
                  heroMounted ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
                )}
              >
                {/* Soft Mint Ambient Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[#CBEFE0]/70 blur-3xl"
                />

                {/* Laptop */}
                <div className="ai-float-laptop relative z-10 w-[93%] sm:w-[90%]">
                  <div className="rounded-t-[20px] border-[7px] border-[#141A18] bg-[#141A18] shadow-[0_28px_60px_rgba(0,42,32,0.18)]">
                    {/* Top Window Chrome */}
                    <div className="flex items-center justify-between bg-[#141A18] px-3 pb-2 pt-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#4B5563]" />
                        <span className="h-2 w-2 rounded-full bg-[#4B5563]" />
                        <span className="h-2 w-2 rounded-full bg-[#4B5563]" />
                      </div>
                      <span className="rounded-md bg-white/8 px-3 py-0.5 font-sans text-[9.5px] font-medium text-[#9CA3AF]">
                        app.skoolmantra.com/ai
                      </span>
                      <span className="w-8" />
                    </div>

                    <div className="grid grid-cols-12 overflow-hidden rounded-[10px] bg-white min-h-[285px] sm:min-h-[315px]">
                      {/* Dark Green Sidebar */}
                      <div className="col-span-2 flex flex-col items-center gap-3.5 bg-[#063226] py-4 text-[#8EC9B3]">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/12 text-white">
                          <Sparkles className="h-4 w-4 text-[#34D399]" />
                        </span>
                        <Home className="h-4 w-4 opacity-70" />
                        <Grid2x2 className="h-4 w-4 opacity-70" />
                        <Users className="h-4 w-4 opacity-70" />
                        <BarChart3 className="h-4 w-4 opacity-70" />
                        <Settings className="mt-auto h-4 w-4 opacity-70" />
                      </div>

                      {/* AI Workspace */}
                      <div className="col-span-10 flex flex-col justify-between bg-[#FAFDFB] p-4 sm:p-5">
                        <div className="flex items-center justify-between border-b border-[#E8EFEA] pb-2.5">
                          <span className="inline-flex items-center gap-1.5 font-heading text-[13px] font-bold text-[#111816]">
                            <BrandMark className="h-3.5 w-3.5" stroke="#0F8A64" />
                            SkoolMantra AI
                          </span>
                          <span className="rounded-full border border-[#CBEAD9] bg-[#E8F7F0] px-2.5 py-0.5 font-sans text-[9.5px] font-semibold text-[#0E5A42]">
                            Concept Preview
                          </span>
                        </div>

                        <div className="my-3.5 space-y-3">
                          {/* User Prompt */}
                          <div className="flex justify-end">
                            <span className="rounded-2xl rounded-br-sm bg-[#0B4E3B] px-3.5 py-2 font-sans text-[11.5px] font-medium text-white shadow-2xs">
                              How many students were absent today?
                            </span>
                          </div>

                          {/* AI Structured Response */}
                          <div className="rounded-2xl border border-[#DCECE4] bg-white p-3.5 shadow-2xs">
                            {heroAiStage === "typing" ? (
                              <div className="flex items-center gap-2 py-3.5">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F8A64]" />
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F8A64] [animation-delay:150ms]" />
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F8A64] [animation-delay:300ms]" />
                                <span className="ml-1 font-sans text-[11.5px] text-[#526066]">
                                  Checking today&apos;s attendance…
                                </span>
                              </div>
                            ) : (
                              <>
                                <p className="flex items-center gap-1.5 font-sans text-[11.5px] font-semibold text-[#111816]">
                                  <Sparkles className="h-3.5 w-3.5 text-[#0F8A64]" />
                                  Here is today&apos;s attendance summary:
                                </p>
                                <div className="mt-2.5 grid grid-cols-3 gap-2">
                                  <div className="rounded-xl bg-[#F2FAF6] px-2.5 py-2 border border-[#DCECE4]">
                                    <p className="font-sans text-[9.5px] text-[#4B5563]">
                                      Status
                                    </p>
                                    <p className="mt-0.5 font-heading text-[11.5px] font-bold text-[#0E5A42]">
                                      Marked
                                    </p>
                                  </div>
                                  <div className="rounded-xl bg-[#F2FAF6] px-2.5 py-2 border border-[#DCECE4]">
                                    <p className="font-sans text-[9.5px] text-[#4B5563]">
                                      View
                                    </p>
                                    <p className="mt-0.5 font-heading text-[11.5px] font-bold text-[#111816]">
                                      Class-wise
                                    </p>
                                  </div>
                                  <div className="rounded-xl bg-[#FEF5E4] px-2.5 py-2 border border-[#F5DFB5]">
                                    <p className="font-sans text-[9.5px] text-[#7A4E12]">
                                      Follow-up
                                    </p>
                                    <p className="mt-0.5 font-heading text-[11.5px] font-bold text-[#9A5B13]">
                                      Notify
                                    </p>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Bottom Prompt Bar */}
                        <div className="flex items-center justify-between rounded-xl border border-[#DCECE4] bg-white px-3 py-2">
                          <span className="font-sans text-[10.5px] text-[#9CA3AF]">
                            Ask about attendance, fees, exams…
                          </span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0F8A64] text-white">
                            <Send className="h-3 w-3" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 h-3 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] shadow-lg" />
                </div>

                {/* Overlapping Mobile Preview on Right */}
                <div className="ai-float-phone hidden sm:flex absolute right-0 bottom-1 z-20 w-[150px] rounded-[26px] border-[5px] border-[#141A18] bg-white shadow-[0_22px_44px_rgba(0,42,32,0.2)] overflow-hidden flex-col justify-between min-h-[260px]">
                  <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-[#E5E7EB]" />
                  <div className="px-3.5 pt-4 pb-3 text-center">
                    <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F7F0]">
                      <BrandMark className="h-6 w-6" stroke="#0F8A64" />
                    </span>
                    <p className="mt-2.5 font-heading text-[13px] font-bold text-[#111816]">
                      SkoolMantra AI
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-[#FEF5E4] px-2.5 py-0.5 font-sans text-[9px] font-semibold text-[#9A5B13]">
                      Coming Soon
                    </span>
                    <div className="mt-3 space-y-1.5 text-left">
                      <div className="rounded-lg border border-[#E5EFEA] bg-[#F7FBF9] px-2.5 py-1.5 font-sans text-[9.5px] font-medium text-[#374151]">
                        Fee summary
                      </div>
                      <div className="rounded-lg border border-[#E5EFEA] bg-[#F7FBF9] px-2.5 py-1.5 font-sans text-[9.5px] font-medium text-[#374151]">
                        Daily attendance
                      </div>
                    </div>
                  </div>
                  <div className="h-2.5 bg-gradient-to-r from-[#0B4E3B] via-[#0F8A64] to-[#34D399]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's Coming — One AI. Endless Ways to Help. */}
      <section className="w-full bg-white py-16 lg:py-20">
        <div
          ref={comingReveal.ref}
          className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E8F7F0] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
              What&apos;s Coming
            </span>
            <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#111816]">
              One AI. Endless Ways to Help.
            </h2>
            <p className="mt-2.5 mx-auto max-w-[560px] font-sans text-[15.5px] text-[#4B5563]">
              Explore the upcoming capabilities of SkoolMantra AI for your
              school.
            </p>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHATS_COMING_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  style={{
                    transitionDelay: comingReveal.inView ? `${idx * 90}ms` : "0ms",
                  }}
                  className={cn(
                    "group flex flex-col justify-between rounded-[24px] border p-7 shadow-[0_6px_22px_rgba(0,42,32,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(0,42,32,0.09)] motion-reduce:transition-none",
                    card.surface,
                    comingReveal.inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform duration-200 group-hover:scale-105",
                          card.iconBg
                        )}
                      >
                        <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                      </span>
                      <StatusBadge status={card.badge} />
                    </div>

                    <h3 className="mt-5 font-heading text-[19px] font-bold text-[#111816]">
                      {card.title}
                    </h3>
                    <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. More Capabilities — Visually Distinct Advanced Capabilities Grid */}
      <section className="w-full bg-[#F6FBF8] border-y border-[#E4F1EA] py-16 lg:py-20">
        <div
          ref={moreReveal.ref}
          className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#DFF3E8] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
                More Capabilities
              </span>
              <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#111816]">
                Explore More with SkoolMantra AI.
              </h2>
            </div>
            <p className="max-w-[400px] font-sans text-[15px] leading-relaxed text-[#4B5563]">
              A growing set of AI capabilities, designed for real school
              operations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_CAPABILITIES.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  style={{
                    transitionDelay: moreReveal.inView ? `${idx * 65}ms` : "0ms",
                  }}
                  className={cn(
                    "group flex flex-col justify-between rounded-[22px] border border-[#DCECE4] bg-white p-6 shadow-2xs transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F8A64]/45 hover:shadow-[0_16px_34px_rgba(0,42,32,0.08)] motion-reduce:transition-none",
                    moreReveal.inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                          card.iconBg
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <StatusBadge status={card.badge} />
                    </div>
                    <h3 className="mt-4 font-heading text-[17px] font-bold text-[#111816]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. How It Works — Ask. Approve. Done. */}
      <section
        id="how-it-works"
        className="w-full bg-white py-16 lg:py-20 scroll-mt-24"
      >
        <div
          ref={howReveal.ref}
          className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-[28px] border border-[#D8ECE2] bg-gradient-to-br from-[#ECF8F2] via-[#F2FAF6] to-[#E8F6EE] p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Steps with Progressive Connecting Line */}
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-white px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42] shadow-2xs">
                  How It Works
                </span>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#111816]">
                  Ask. Approve.{" "}
                  <span className="text-[#0F8A64]">Done.</span>
                </h2>
                <p className="mt-3 font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
                  A simple, human-controlled workflow built for schools.
                </p>

                <ol className="relative mt-8 space-y-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[15px] top-4 bottom-4 w-0.5 bg-[#CBE7DA]"
                  >
                    <div
                      className="w-full bg-[#0F8A64] transition-all duration-1000 ease-out motion-reduce:transition-none"
                      style={{ height: howReveal.inView ? "100%" : "0%" }}
                    />
                  </div>
                  {[
                    "Ask in plain language",
                    "Review and approve (when needed)",
                    "Get it done and stay updated",
                  ].map((step, i) => (
                    <li
                      key={step}
                      style={{
                        transitionDelay: howReveal.inView
                          ? `${120 + i * 140}ms`
                          : "0ms",
                      }}
                      className={cn(
                        "relative z-10 flex items-center gap-3.5 transition-all duration-500 ease-out motion-reduce:transition-none",
                        howReveal.inView
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-3 opacity-0"
                      )}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F8A64] font-heading text-[13px] font-bold text-white shadow-[0_4px_12px_rgba(15,138,100,0.28)]">
                        {i + 1}
                      </span>
                      <span className="font-sans text-[15px] font-semibold text-[#111816]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Right Interactive Concept Preview */}
              <div className="lg:col-span-7">
                <div className="rounded-[24px] border border-[#D4E9DE] bg-white p-5 sm:p-7 shadow-[0_20px_48px_rgba(0,42,32,0.08)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] pb-3.5">
                    <span className="inline-flex items-center gap-1.5 font-heading text-[15px] font-bold text-[#111816]">
                      <BrandMark className="h-4 w-4" stroke="#0F8A64" />
                      SkoolMantra AI
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#F2FAF6] px-2.5 py-0.5 font-sans text-[10.5px] font-semibold text-[#0E5A42]">
                        {approvedDemo ? "Step 3 · Done" : "Step 2 · Review"}
                      </span>
                      <span className="rounded-full border border-[#CBEAD9] bg-[#E8F7F0] px-2.5 py-0.5 font-sans text-[10.5px] font-semibold text-[#0E5A42]">
                        Concept Preview
                      </span>
                    </div>
                  </div>

                  {/* Step 01: Ask */}
                  <div className="mt-5">
                    <p className="mb-1.5 text-right font-sans text-[10.5px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      01 · Ask
                    </p>
                    <div className="flex justify-end">
                      <span className="rounded-2xl rounded-br-sm bg-[#0B4E3B] px-5 py-2.5 font-sans text-[13px] font-medium text-white shadow-2xs">
                        Remind all Class 8 parents with pending fees.
                      </span>
                    </div>
                  </div>

                  {/* Step 02 & 03: Review/Approve -> Done */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-stretch">
                    <div className="sm:col-span-7 flex flex-col justify-between rounded-2xl border border-[#DCECE4] bg-[#FAFDFB] p-4 shadow-2xs">
                      <div>
                        <p className="font-sans text-[10.5px] font-semibold uppercase tracking-wider text-[#0F8A64]">
                          02 · Review &amp; Approve
                        </p>
                        <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[13.5px] font-semibold text-[#111816]">
                          <Sparkles className="h-4 w-4 text-[#0F8A64]" />
                          Send fee reminder to 22 parents?
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setApprovedDemo(false)}
                          className={cn(
                            "rounded-xl border px-4 py-1.5 font-sans text-[12.5px] font-medium transition-colors cursor-pointer",
                            !approvedDemo
                              ? "border-[#0F8A64] bg-[#E5F6EE] text-[#0B4E3B]"
                              : "border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F3F4F6]"
                          )}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => setApprovedDemo(true)}
                          className={cn(
                            "rounded-xl px-5 py-1.5 font-sans text-[12.5px] font-semibold transition-all cursor-pointer",
                            approvedDemo
                              ? "bg-[#0F8A64] text-white shadow-[0_6px_16px_rgba(15,138,100,0.3)]"
                              : "bg-[#0F8A64]/85 text-white hover:bg-[#0F8A64]"
                          )}
                        >
                          Approve
                        </button>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "sm:col-span-5 relative flex flex-col justify-center rounded-2xl border p-4 shadow-2xs transition-all duration-300",
                        approvedDemo
                          ? "border-[#9EE2B6] bg-[#F2FAF6] opacity-100 scale-100"
                          : "border-[#E5E7EB] bg-[#F9FAFB] opacity-70 scale-[0.98]"
                      )}
                    >
                      <p className="font-sans text-[10.5px] font-semibold uppercase tracking-wider text-[#0F8A64]">
                        03 · Done
                      </p>
                      <div className="mt-2 flex items-center gap-2.5">
                        <CheckCircle2
                          className={cn(
                            "h-6 w-6 shrink-0 transition-transform duration-300",
                            approvedDemo
                              ? "text-[#0F8A64] scale-110"
                              : "text-[#9CA3AF] scale-95"
                          )}
                        />
                        <div>
                          <p className="font-heading text-[13px] font-bold text-[#111816]">
                            {approvedDemo
                              ? "22 reminders scheduled"
                              : "Awaiting approval"}
                          </p>
                          <p className="font-sans text-[11px] text-[#4B5563]">
                            {approvedDemo
                              ? "Will be sent today."
                              : "Click Approve to confirm."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI Connect — Your School Data. Connected to AI. */}
      <section className="w-full bg-white py-16 lg:py-20">
        <div
          ref={connectReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            connectReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full bg-[#E8F7F0] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
                  AI Connect
                </span>
                <StatusBadge status="Coming Soon" />
              </div>

              <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-[#111816]">
                <span className="block">Your School Data.</span>
                <span className="block text-[#0F8A64]">Connected to AI.</span>
              </h2>

              <p className="mt-4 font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
                Explore how SkoolMantra AI may work with tools like ChatGPT,
                Claude and other apps through secure integrations (via MCP).
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Use SkoolMantra in tools like ChatGPT & Claude",
                  "Access school data with your permissions",
                  "Get answers, reports and take action (with approval)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 font-sans text-[14.5px] font-medium text-[#1F2937]"
                  >
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Hub & Spoke Diagram with Clear Upcoming Integration Indicators */}
            <div className="lg:col-span-7">
              <div className="relative grid grid-cols-1 sm:grid-cols-12 items-center gap-5 rounded-[28px] bg-gradient-to-br from-[#F5FBF8] to-[#ECF7F1] border border-[#DCECE4] p-6 sm:p-9 overflow-hidden">
                {/* Concentric Soft Mint Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[290px] w-[290px] rounded-full border border-[#0F8A64]/12 bg-white/40"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full border border-[#0F8A64]/[0.08]"
                />

                {/* Animated SVG Connection Flow Lines (Desktop) */}
                <svg
                  viewBox="0 0 600 220"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
                >
                  <path
                    d="M145 78 C200 78 210 110 245 110"
                    stroke="#0F8A64"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                    className="ai-dash-flow"
                  />
                  <path
                    d="M145 142 C200 142 210 110 245 110"
                    stroke="#0F8A64"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                    className="ai-dash-flow"
                  />
                  <path
                    d="M375 110 C405 110 415 48 445 48"
                    stroke="#0F8A64"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                    className="ai-dash-flow"
                  />
                  <path
                    d="M375 110 C405 110 415 92 445 92"
                    stroke="#0F8A64"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                    className="ai-dash-flow"
                  />
                  <path
                    d="M375 110 C405 110 415 136 445 136"
                    stroke="#0F8A64"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                    className="ai-dash-flow"
                  />
                  <path
                    d="M375 110 C405 110 415 178 445 178"
                    stroke="#0F8A64"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                    className="ai-dash-flow"
                  />
                </svg>

                {/* Left AI Clients */}
                <div className="relative z-10 sm:col-span-3 flex sm:flex-col gap-3 justify-center">
                  {[
                    { name: "ChatGPT", color: "text-[#111816]" },
                    { name: "Claude", color: "text-[#D97757]" },
                  ].map((client) => (
                    <div
                      key={client.name}
                      className="flex flex-col items-center rounded-2xl border border-[#DCECE4] bg-white px-4 py-3 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:shadow-md"
                    >
                      <div className="flex items-center gap-1.5 font-heading text-[14px] font-bold text-[#111816]">
                        <Sparkles
                          className={cn("h-4 w-4", client.color)}
                          aria-hidden="true"
                        />
                        <span>{client.name}</span>
                      </div>
                      <span className="mt-1 font-sans text-[10px] font-medium text-[#6B7280]">
                        Planned (MCP)
                      </span>
                    </div>
                  ))}
                </div>

                {/* Center Hub */}
                <div className="relative z-10 sm:col-span-5 flex justify-center">
                  <div className="w-full max-w-[220px] rounded-[26px] border-2 border-[#BCE3D0] bg-white p-6 text-center shadow-[0_20px_46px_rgba(0,42,32,0.12)] transition-transform duration-300 hover:scale-[1.02]">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F7F0]">
                      <BrandMark className="h-8 w-8" stroke="#0F8A64" />
                    </span>
                    <p className="mt-3 font-heading text-[17.5px] font-bold text-[#111816]">
                      SkoolMantra AI
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-[#FEF5E4] px-3 py-0.5 font-sans text-[10.5px] font-semibold text-[#9A5B13]">
                      Upcoming Hub
                    </span>
                  </div>
                </div>

                {/* Right Connected Apps */}
                <div className="relative z-10 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-2.5">
                  {[
                    { name: "Google Drive", dot: "bg-[#34A853]" },
                    { name: "Gmail", dot: "bg-[#EA4335]" },
                    { name: "Tally", dot: "bg-[#2563EB]" },
                  ].map((app) => (
                    <div
                      key={app.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#DCECE4] bg-white px-3.5 py-2.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:shadow-sm"
                    >
                      <span className="flex items-center gap-2 font-heading text-[13px] font-bold text-[#111816]">
                        <span className={cn("h-2.5 w-2.5 rounded-full", app.dot)} />
                        {app.name}
                      </span>
                      <span className="font-sans text-[9.5px] font-medium text-[#6B7280]">
                        Upcoming
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DCECE4] bg-white px-3.5 py-2.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:shadow-sm">
                    <span className="flex items-center gap-2 font-heading text-[13px] font-bold text-[#111816]">
                      <Grid2x2 className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
                      More Apps
                    </span>
                    <span className="font-sans text-[9.5px] font-medium text-[#6B7280]">
                      Planned
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Your Data. Your Control. — Dark Green Privacy Banner */}
      <section className="w-full bg-white pb-16 lg:pb-20">
        <div
          ref={privacyReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            privacyReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          )}
        >
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#052E23] via-[#084434] to-[#04241B] p-8 sm:p-12 text-white ring-1 ring-white/10 shadow-[0_24px_56px_rgba(0,42,32,0.18)]">
            <svg
              viewBox="0 0 1200 120"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="ai-wave-drift pointer-events-none absolute inset-x-0 bottom-0 h-20 w-[106%] opacity-20"
            >
              <path
                d="M0 90C280 20 560 110 860 40C1020 5 1120 20 1200 45V120H0V90Z"
                fill="#16C784"
              />
            </svg>
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-[#A8F0D0] px-3.5 py-1 font-sans text-[11.5px] font-bold text-[#073B2C]">
                  Your Data. Your Control.
                </span>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-bold leading-[1.12] tracking-[-0.025em] !text-white">
                  <span className="block">Built for Schools.</span>
                  <span className="block text-[#6EE7B7]">
                    With Privacy and Control.
                  </span>
                </h2>
                <p className="mt-3 font-sans text-[14.5px] leading-relaxed text-[#D0E6DD]">
                  SkoolMantra AI is designed with strong data privacy,
                  role-based access and human control at every step.
                </p>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {[
                  { icon: ShieldCheck, label: "You Approve\nEvery Change" },
                  { icon: Users, label: "Role-based\nAccess" },
                  { icon: Lock, label: "Privacy\nFirst" },
                  { icon: Layers, label: "Activity\nAudit Trail" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      style={{
                        transitionDelay: privacyReveal.inView
                          ? `${100 + idx * 80}ms`
                          : "0ms",
                      }}
                      className={cn(
                        "group flex flex-col items-center rounded-2xl border border-white/10 bg-white/6 px-3 py-4 backdrop-blur-xs transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#6EE7B7]/40 hover:bg-white/10 motion-reduce:transition-none",
                        privacyReveal.inView
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3 opacity-0"
                      )}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0B4E3B] shadow-md transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                      </span>
                      <p className="mt-3 whitespace-pre-line font-sans text-[12.5px] font-semibold leading-snug text-white">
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

      {/* 7. For Every Type of School — Built for All Kinds of Schools. */}
      <section className="w-full bg-[#F4FBF7] border-y border-[#E3F1EA] py-16 lg:py-20">
        <div
          ref={boardsReveal.ref}
          className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8"
        >
          <span className="inline-block rounded-full bg-[#DFF3E8] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
            For Every Type of School
          </span>
          <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#111816]">
            Built for{" "}
            <span className="text-[#0F8A64]">All Kinds of Schools.</span>
          </h2>
          <p className="mt-2 font-sans text-[15.5px] text-[#4B5563]">
            SkoolMantra AI will work across different boards, school types and
            setups.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SCHOOL_BOARDS.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.label}
                  style={{
                    transitionDelay: boardsReveal.inView ? `${idx * 65}ms` : "0ms",
                  }}
                  className={cn(
                    "group flex h-full flex-col items-center justify-center rounded-[20px] border border-[#DCECE4] bg-white px-4 py-6 text-center shadow-2xs transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F8A64]/45 hover:shadow-[0_14px_30px_rgba(0,42,32,0.08)] motion-reduce:transition-none",
                    boardsReveal.inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  )}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF7F1] text-[#0F8A64] transition-colors duration-200 group-hover:bg-[#0F8A64] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-3.5 whitespace-pre-line font-heading text-[14.5px] font-bold leading-snug text-[#111816]">
                    {b.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQ — Questions about SkoolMantra AI. */}
      <section className="w-full bg-white py-16 lg:py-20">
        <div
          ref={faqReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            faqReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-block rounded-full bg-[#E8F7F0] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
                FAQ
              </span>
              <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-[#111816]">
                Questions about{" "}
                <span className="block text-[#0F8A64]">SkoolMantra AI.</span>
              </h2>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#4B5563]">
                Find answers to the most common questions about our upcoming AI
                capabilities.
              </p>

              {/* Premium AI Assistant Conversational Illustration */}
              <div className="relative mt-8 max-w-[290px]">
                {/* Soft Mint Radial Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-3xl bg-[#BCEFD9]/45 blur-2xl"
                />

                <div className="ai-float-laptop relative rounded-2xl border border-[#D4E9DE] bg-gradient-to-br from-[#F4FBF7] via-white to-[#ECF8F2] p-4 shadow-[0_14px_34px_rgba(0,42,32,0.08)]">
                  {/* Top AI Header */}
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F8A64] to-[#063A2C] text-white shadow-[0_8px_20px_rgba(15,138,100,0.32)]">
                      <BrandMark className="h-5.5 w-5.5" stroke="#FFFFFF" />
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#A8F0D0] text-[#063A2C] ring-2 ring-white"
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-[13px] font-bold text-[#111816]">
                        SkoolMantra AI
                      </p>
                      <p className="font-sans text-[11px] font-medium text-[#0F8A64]">
                        Answers in plain language
                      </p>
                    </div>
                  </div>

                  {/* Subtle Conversational Preview Bars */}
                  <div className="mt-3.5 space-y-2">
                    <div className="ml-auto w-[78%] rounded-xl rounded-br-sm bg-[#0B4E3B] px-3 py-2">
                      <div className="h-1.5 w-4/5 rounded-full bg-white/85" />
                    </div>
                    <div className="w-[88%] rounded-xl rounded-bl-sm border border-[#DCECE4] bg-white px-3 py-2.5 shadow-2xs">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0F8A64]" />
                        <div className="h-1.5 w-3/4 rounded-full bg-[#CBE7DA]" />
                      </div>
                      <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#E5F4EC]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {AI_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={cn(
                      "overflow-hidden rounded-2xl border transition-all duration-200",
                      isOpen
                        ? "border-[#BCE3D0] bg-[#EFF9F4] shadow-2xs"
                        : "border-[#E6EAE8] bg-white hover:border-[#CBE7DA]"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left font-heading text-[16px] font-bold text-[#111816] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                          isOpen
                            ? "bg-[#0F8A64] text-white"
                            : "bg-[#F3F6F5] text-[#6B7280]"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isOpen ? "rotate-180" : "rotate-0"
                          )}
                        />
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-250 ease-out motion-reduce:transition-none",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-5 font-sans text-[14.5px] leading-relaxed text-[#374151]">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Closing CTA — Be Among the First to Experience SkoolMantra AI. */}
      <section className="w-full bg-white pt-2 pb-16 lg:pb-24">
        <div
          ref={ctaReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            ctaReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          )}
        >
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#052E23] via-[#084434] to-[#04241B] px-7 py-11 sm:px-12 sm:py-13 text-white ring-1 ring-white/10 shadow-[0_24px_56px_rgba(0,42,32,0.2)]">
            <svg
              viewBox="0 0 1200 120"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="ai-wave-drift pointer-events-none absolute inset-x-0 bottom-0 h-20 w-[106%] opacity-20"
            >
              <path
                d="M0 95C300 30 620 110 920 40C1060 10 1140 25 1200 50V120H0V95Z"
                fill="#16C784"
              />
            </svg>
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-[1.12] tracking-[-0.02em] !text-white">
                  Be Among the First to
                  <span className="block">
                    Experience{" "}
                    <span className="text-[#6EE7B7]">SkoolMantra AI.</span>
                  </span>
                </h2>
                <p className="mt-3 max-w-[470px] font-sans text-[15px] leading-relaxed text-[#D0E6DD]">
                  Get early access updates and be among the first to explore a
                  smarter way to run your school.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden lg:block h-16 w-px bg-white/20"
              />

              <div className="flex flex-col items-start lg:items-center gap-2.5">
                <RequestEarlyAccessButton
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white px-8 font-sans text-[15px] font-bold text-[#073B2C] shadow-[0_12px_28px_rgba(0,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EBF7F1] hover:shadow-[0_16px_34px_rgba(0,0,0,0.3)] whitespace-nowrap cursor-pointer"
                >
                  <Bell className="h-4 w-4 text-[#0F8A64]" aria-hidden="true" />
                  <span>Request Early Access</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </RequestEarlyAccessButton>
                <p className="inline-flex items-center gap-1.5 font-sans text-[12px] text-[#CBE3DA]">
                  <Rocket className="h-3.5 w-3.5 text-[#6EE7B7]" />
                  <span>Coming Soon · Be the first to know</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
