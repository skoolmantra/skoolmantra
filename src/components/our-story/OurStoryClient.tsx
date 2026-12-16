"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Clock,
  Code2,
  Flag,
  Layers,
  Lightbulb,
  Rocket,
  Settings,
  ShieldCheck,
  Target,
  User,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke="#0F7657"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CHALLENGES = [
  { icon: Layers, text: "Using multiple, disconnected tools" },
  { icon: Clock, text: "Spending too much time on manual work" },
  { icon: Users, text: "Facing communication gaps" },
  { icon: BarChart3, text: "Lacking a unified view of school operations" },
];

const MILESTONES = [
  {
    badge: "2020",
    side: "left" as const,
    icon: Lightbulb,
    title: "The Spark – An Idea Takes Shape",
    description:
      "The vision for a simpler and more connected school management platform was conceived.",
  },
  {
    badge: "2021",
    side: "right" as const,
    icon: Code2,
    title: "Development Begins",
    description:
      "Work started on building the core platform, with a focus on real school needs and everyday workflows.",
  },
  {
    badge: "Identity",
    side: "left" as const,
    icon: Layers,
    title: "A Name with a Purpose",
    description:
      "The platform got its identity — SkoolMantra. A name that reflects our focus on school management and education technology.",
  },
  {
    badge: "Foundation",
    side: "right" as const,
    icon: Boxes,
    title: "Building the Foundation",
    description:
      "Key modules like Academics, Administration and Student Management took shape, creating the core of a comprehensive School ERP.",
  },
  {
    badge: "Expansion",
    side: "left" as const,
    icon: Settings,
    title: "Growing into a Complete Platform",
    description:
      "The platform expanded with Finance, Communication, Reports and more — bringing all major school operations together.",
  },
  {
    badge: "School OS",
    side: "right" as const,
    icon: Rocket,
    title: "A Complete School ERP",
    description:
      "SkoolMantra evolved into a complete, integrated School ERP platform built for real-world school operations.",
  },
];

const PRINCIPLES = [
  {
    icon: Target,
    title: "Simplicity",
    desc: "Keep it easy to use and practical.",
  },
  {
    icon: Layers,
    title: "Connection",
    desc: "Bring school operations together.",
  },
  {
    icon: Users,
    title: "School-First",
    desc: "Build for the real needs of schools.",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    desc: "Be a reliable and long-term partner.",
  },
];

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

export function OurStoryClient() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [heroMounted, setHeroMounted] = useState(false);

  const beginningReveal = useInView(0.14);
  const challengeReveal = useInView(0.14);
  const journeyReveal = useInView(0.08);
  const founderReveal = useInView(0.14);
  const bottomReveal = useInView(0.14);

  useEffect(() => {
    setHeroMounted(true);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const start = windowH * 0.72;
      const scrolled = start - rect.top;
      const ratio = Math.max(0, Math.min(1, scrolled / rect.height));
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="w-full bg-white overflow-x-clip">
      {/* 1. Hero — Every great journey begins with an idea. */}
      <section className="relative w-full bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div
              className={cn(
                "lg:col-span-6 transition-all duration-700 ease-out motion-reduce:transition-none",
                heroMounted
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              )}
            >
              <span className="inline-block rounded-full border border-[#CBE6D8] bg-[#E3F3EC] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E6E52]">
                Our Story
              </span>

              <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#141918]">
                Every great journey{" "}
                <span className="block">
                  begins with{" "}
                  <span className="text-[#0E7A56]">an idea.</span>
                </span>
              </h1>

              <p className="mt-4 max-w-[500px] font-sans text-[16px] sm:text-[17px] leading-relaxed text-[#4B5563]">
                The story of SkoolMantra is a story of a simple idea — to make
                school management simpler, more connected and more efficient
                with the power of technology.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/modules"
                  style={{ color: "#FFFFFF" }}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0F7657] px-6 font-sans text-[14.5px] font-semibold !text-white shadow-[0_8px_22px_rgba(15,118,87,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B5D44]"
                >
                  <span>Explore SkoolMantra</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/early-access"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#0F7657]/40 bg-white px-6 font-sans text-[14.5px] font-semibold text-[#141918] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F7657] hover:bg-[#EBF6F1]"
                >
                  Get Free Early Access
                </Link>
              </div>
            </div>

            {/* Right School Campus Photo with Soft Mint Shape */}
            <div
              className={cn(
                "lg:col-span-6 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
                heroMounted ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
              )}
            >
              <div className="relative mx-auto max-w-[560px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -left-5 h-44 w-44 rounded-full bg-[#D7F0E5] opacity-75 blur-2xl"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-[#E5EAE8] bg-[#F5F7F6] shadow-[0_18px_44px_rgba(0,42,32,0.1)]">
                  <Image
                    src="/images/about-school-campus.jpg"
                    alt="Modern Indian school campus"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Beginning — Where It All Started */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div
          ref={beginningReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            beginningReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Laptop Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[22px] border border-[#E5EAE8] bg-gradient-to-br from-[#F3F8F6] via-[#FAFDFB] to-[#E6F4EE] p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,42,32,0.06)]">
                <div className="mx-auto max-w-[280px] rounded-t-[14px] border-[5px] border-[#1A1D1C] bg-white px-6 py-10 text-center shadow-md">
                  <BrandMark className="mx-auto h-9 w-9" />
                  <p className="mt-3 font-heading text-[20px] font-bold tracking-tight text-[#141918]">
                    SkoolMantra
                  </p>
                </div>
                <div className="mx-auto h-2.5 max-w-[310px] rounded-b-lg bg-gradient-to-b from-[#D1D5DB] to-[#9CA3AF]" />
              </div>
            </div>

            {/* Right Story Copy */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E6E52]">
                The Beginning
              </span>
              <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
                Where It All Started
              </h2>
              <p className="mt-4 font-sans text-[15.5px] sm:text-[16px] leading-relaxed text-[#4B5563]">
                In 2020, we saw a clear opportunity — schools were doing
                incredible work in education, but still relying on scattered
                tools, manual processes and time-consuming administrative work.
              </p>
              <p className="mt-3.5 font-sans text-[15.5px] sm:text-[16px] leading-relaxed text-[#4B5563]">
                That&apos;s when the idea for SkoolMantra was born — a unified
                platform designed to bring all school operations together in one
                place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Challenge — The Problem We Wanted to Solve */}
      <section className="w-full bg-white py-8 sm:py-12">
        <div
          ref={challengeReveal.ref}
          className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8"
        >
          <div className="rounded-[26px] border border-[#DCECE4] bg-[#EBF6F1] p-7 sm:p-10 shadow-[0_10px_32px_rgba(0,42,32,0.04)]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-white px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E6E52] shadow-2xs">
                  The Challenge
                </span>
                <h2 className="mt-3.5 font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141918]">
                  The Problem We Wanted to Solve
                </h2>
                <p className="mt-3 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                  Running a school is about much more than teaching. It involves
                  coordination, communication, administration and countless
                  day-to-day tasks. We noticed that many schools were:
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {CHALLENGES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.text}
                      style={{
                        transitionDelay: challengeReveal.inView
                          ? `${idx * 75}ms`
                          : "0ms",
                      }}
                      className={cn(
                        "group flex flex-col items-center justify-center rounded-[18px] border border-[#DCECE4] bg-white p-4.5 text-center shadow-[0_4px_14px_rgba(0,42,32,0.03)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F7657]/40 hover:shadow-[0_12px_26px_rgba(0,42,32,0.08)] motion-reduce:transition-none",
                        challengeReveal.inView
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0"
                      )}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF6F1] text-[#0F7657] transition-colors duration-200 group-hover:bg-[#0F7657] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-3 font-sans text-[12.5px] font-medium leading-snug text-[#1F2937]">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Journey — Interactive Vertical Scroll Timeline */}
      <section className="w-full bg-white py-14 sm:py-18">
        <div
          ref={journeyReveal.ref}
          className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 md:px-8"
        >
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E6E52]">
              Our Journey
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141918]">
              From an Idea to SkoolMantra
            </h2>
            <p className="mt-2 font-sans text-[15px] text-[#4B5563]">
              A look at the key milestones that shaped our journey so far.
            </p>
          </div>

          {/* Alternating Vertical Timeline */}
          <div ref={timelineRef} className="relative mt-14">
            {/* Center Track Line (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#DCECE4]"
            >
              <div
                style={{ height: `${Math.round(progress * 100)}%` }}
                className="w-full bg-[#0F7657] transition-[height] duration-150 ease-out"
              />
            </div>

            <div className="space-y-6 md:space-y-8">
              {MILESTONES.map((m, idx) => {
                const Icon = m.icon;
                const isLeft = m.side === "left";
                const reached = progress >= idx / MILESTONES.length;

                return (
                  <div
                    key={m.title}
                    className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-center"
                  >
                    {/* Center Node Dot (Desktop) */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-4 w-4 rounded-full border-2 transition-colors duration-300",
                        reached
                          ? "border-[#0F7657] bg-[#0F7657]"
                          : "border-[#0F7657] bg-white"
                      )}
                    />

                    {/* Card */}
                    <div
                      className={cn(
                        isLeft
                          ? "md:col-start-1"
                          : "md:col-start-2"
                      )}
                    >
                      <div className="flex items-start gap-4 rounded-[20px] border border-[#E5EAE8] bg-white p-6 shadow-[0_6px_22px_rgba(0,42,32,0.04)] transition-all duration-200 hover:border-[#0F7657]/35 hover:shadow-[0_10px_28px_rgba(0,42,32,0.07)]">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EBF6F1] text-[#0F7657]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="inline-block rounded-full bg-[#0F7657] px-3 py-0.5 font-sans text-[11px] font-semibold text-white">
                            {m.badge}
                          </span>
                          <h3 className="mt-2 font-heading text-[18px] font-bold text-[#141918]">
                            {m.title}
                          </h3>
                          <p className="mt-1 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                            {m.description}
                          </p>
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

      {/* 5. Founder Message */}
      <section className="w-full bg-white py-8 sm:py-12">
        <div
          ref={founderReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            founderReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="rounded-[24px] border border-[#DCECE4] bg-[#F2FAF6] p-7 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Replaceable Founder Photo Placeholder (No AI Portrait) */}
              <div className="lg:col-span-3">
                <div className="flex aspect-[4/3.6] w-full flex-col items-center justify-center rounded-[18px] border border-dashed border-[#B7D8C9] bg-white/80 p-5 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E3F3EC] text-[#0F7657]">
                    <User className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-heading text-[14px] font-bold text-[#141918]">
                    Saurabh Mishra
                  </p>
                  <p className="mt-0.5 font-sans text-[11.5px] text-[#6B7280]">
                    [Founder photo — ready for official portrait]
                  </p>
                </div>
              </div>

              {/* Message Body */}
              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11.5px] font-semibold text-[#0E6E52]">
                  A Message from the Founder
                </span>
                <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141918]">
                  Building SkoolMantra with a purpose.
                </h2>
                <blockquote className="mt-3.5 font-sans text-[15.5px] italic font-medium leading-relaxed text-[#141918]">
                  <span className="mr-1.5 font-heading text-2xl not-italic font-bold text-[#0F7657]">
                    “
                  </span>
                  I believe schools should spend less time managing complexity
                  and more time creating opportunities for their students.
                </blockquote>
                <p className="mt-3.5 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                  SkoolMantra began with a simple idea in 2020 and has since
                  been a journey of learning, building and continuously
                  improving. Our goal has always been to create technology that
                  genuinely supports the people who run and grow schools.
                </p>
                <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                  This is more than just software for us — it&apos;s a
                  commitment to make school management simpler, more efficient
                  and more meaningful.
                </p>
              </div>

              {/* Signature & Attribution */}
              <div className="lg:col-span-3 lg:border-l lg:border-[#D4E6DD] lg:pl-7">
                <p className="font-heading text-2xl italic font-semibold text-[#0F7657]">
                  Saurabh Mishra
                </p>
                <p className="mt-2 font-heading text-[15px] font-bold text-[#141918]">
                  Saurabh Mishra
                </p>
                <p className="font-sans text-[13px] text-[#4B5563]">
                  Founder, SkoolMantra
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Split — Our Guiding Principles + The Future We Are Building */}
      <section className="w-full bg-white pt-10 pb-18 sm:pt-12 sm:pb-22">
        <div
          ref={bottomReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            bottomReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Our Guiding Principles */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11.5px] font-semibold text-[#0E6E52]">
                What We Believe
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141918]">
                Our Guiding Principles
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {PRINCIPLES.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.title}
                      className="group rounded-[18px] border border-[#E5EAE8] bg-[#FAFDFB] p-4 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F7657]/40 hover:bg-white hover:shadow-[0_10px_24px_rgba(0,42,32,0.06)]"
                    >
                      <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3F3EC] text-[#0F7657] transition-colors duration-200 group-hover:bg-[#0F7657] group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-2.5 font-heading text-[14.5px] font-bold text-[#141918]">
                        {p.title}
                      </h3>
                      <p className="mt-1 font-sans text-[11.5px] leading-snug text-[#4B5563]">
                        {p.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: The Future We Are Building */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#EAEAEA] lg:pl-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11.5px] font-semibold text-[#0E6E52]">
                    The Road Ahead
                  </span>
                  <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141918]">
                    The Future We Are Building
                  </h2>
                </div>
                <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EBF6F1] text-[#0F7657]">
                  <Flag className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#4B5563]">
                To become a trusted technology partner for schools across India,
                helping create a more connected, organised and future-ready
                education ecosystem.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/early-access"
                  style={{ color: "#FFFFFF" }}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0F7657] px-6 font-sans text-[14.5px] font-semibold !text-white shadow-[0_8px_22px_rgba(15,118,87,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B5D44]"
                >
                  <span>Get Free Early Access</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/modules"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#0F7657]/40 bg-white px-6 font-sans text-[14.5px] font-semibold text-[#141918] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F7657] hover:bg-[#EBF6F1]"
                >
                  Explore SkoolMantra
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
