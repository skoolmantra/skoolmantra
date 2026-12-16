"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  Clock,
  Cpu,
  Gift,
  Globe,
  GraduationCap,
  HeartPulse,
  Laptop,
  Lightbulb,
  MapPin,
  Plane,
  PlayCircle,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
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
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function SparkLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 6L12 10M20 13L13 14M17 20L12 17"
        stroke="#26A679"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SparkRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 6L12 10M4 13L11 14M7 20L12 17"
        stroke="#26A679"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const WHY_CARDS = [
  {
    icon: Lightbulb,
    title: "Think Bold",
    desc: "Your ideas deserve to be heard.",
  },
  {
    icon: Rocket,
    title: "Build Better",
    desc: "Create products that solve real problems.",
  },
  {
    icon: TrendingUp,
    title: "Grow Together",
    desc: "Learn new skills and grow with the team.",
  },
  {
    icon: Target,
    title: "Own Your Impact",
    desc: "Take initiative and make a difference.",
  },
];

const PERKS_CARDS = [
  {
    icon: Clock,
    title: "Flexible Hours",
    desc: "Work with flexibility and manage your day.",
  },
  {
    icon: Globe,
    title: "Work From Anywhere",
    desc: "Enjoy location flexibility.",
  },
  {
    icon: HeartPulse,
    title: "Health & Wellness",
    desc: "Wellbeing-focused benefits for you and your family.",
  },
  {
    icon: Gift,
    title: "SkoolMantra Welcome Kit",
    desc: "A special welcome when you join us.",
  },
  {
    icon: Cpu,
    title: "Popular AIs on Us",
    desc: "Access top AI tools and subscriptions to boost your creativity.",
  },
  {
    icon: Laptop,
    title: "Laptop on Us",
    desc: "The right technology to do your best work.",
  },
  {
    icon: Plane,
    title: "Team Trips",
    desc: "Make memories and experiences together.",
  },
  {
    icon: GraduationCap,
    title: "Learning Budget",
    desc: "Invest in courses, events and certifications for your growth.",
  },
];

const MORE_PERKS = [
  "Performance-based rewards",
  "Recognition for great ideas",
  "Celebrations and team moments",
  "Team lunches and celebrations",
  "Career growth opportunities",
  "Extra time to recharge",
];

const LIFE_MOMENTS = [
  {
    src: "/images/careers-life-collab.jpg?v=1",
    alt: "SkoolMantra product designers and developers collaborating at a glass whiteboard",
    caption: "Team Collaboration",
  },
  {
    src: "/images/careers-life-workshop.jpg?v=1",
    alt: "SkoolMantra engineers pair-programming in a bright modern workspace",
    caption: "Building Together",
  },
  {
    src: "/images/careers-life-culture.jpg?v=1",
    alt: "SkoolMantra team having a lively product discussion in the office lounge",
    caption: "Culture & Growth",
  },
];

interface JobOpening {
  id: string;
  title: string;
  department: string;
  workMode: string;
  type: string;
  responsibilities: string[];
  skills: string[];
  applyHref: string;
}

const OPEN_ROLES: JobOpening[] = [
  {
    id: "technical-support-executive",
    title: "Technical Support Executive",
    department: "Customer Support / Technical Support",
    workMode: "Fully Remote",
    type: "Full-time",
    responsibilities: [
      "Help schools resolve SCHOOL OS software-related queries.",
      "Assist users with product navigation and troubleshooting.",
      "Identify and report technical issues to the technical team.",
      "Provide professional and timely customer support.",
      "Help schools with software onboarding and basic usage guidance.",
    ],
    skills: [
      "Good communication skills.",
      "Basic computer and software troubleshooting knowledge.",
      "Patience and problem-solving ability.",
      "Experience in customer or technical support is preferred.",
    ],
    applyHref:
      "mailto:hello@skoolmantra.com?subject=Application%20for%20Technical%20Support%20Executive%20(Remote)",
  },
  {
    id: "digital-marketing-executive",
    title: "Digital Marketing Executive",
    department: "Marketing",
    workMode: "Fully Remote",
    type: "Full-time",
    responsibilities: [
      "Manage SkoolMantra's social media presence.",
      "Plan and publish engaging digital content.",
      "Support digital marketing campaigns and lead generation.",
      "Help improve brand awareness and online reach.",
      "Track and report marketing performance.",
    ],
    skills: [
      "Knowledge of social media platforms.",
      "Content planning and basic copywriting skills.",
      "Understanding of digital marketing.",
      "Creativity and communication skills.",
      "Experience with Canva or similar tools is preferred.",
    ],
    applyHref:
      "mailto:hello@skoolmantra.com?subject=Application%20for%20Digital%20Marketing%20Executive%20(Remote)",
  },
];

export function CareersPageClient() {
  const [heroMounted, setHeroMounted] = useState(false);
  useEffect(() => {
    setHeroMounted(true);
  }, []);

  const workplaceReveal = useInView(0.14);
  const whyReveal = useInView(0.14);
  const perksReveal = useInView(0.12);
  const lifeReveal = useInView(0.14);
  const opportunitiesReveal = useInView(0.14);
  const ctaReveal = useInView(0.14);

  return (
    <div className="w-full bg-white overflow-x-clip">
      {/* 1. Hero — Build Something That Matters. */}
      <section className="w-full bg-white pt-6 sm:pt-8 pb-10 sm:pb-14">
        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#DCECE4] bg-gradient-to-br from-[#ECF7F1] via-[#F3FBF7] to-[#E5F4EC] shadow-[0_14px_40px_rgba(0,42,32,0.05)]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Copy */}
              <div
                className={cn(
                  "p-7 sm:p-10 lg:col-span-6 lg:py-14 lg:pl-12 lg:pr-6 transition-all duration-700 ease-out motion-reduce:transition-none",
                  heroMounted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                )}
              >
                <span className="inline-block rounded-full bg-[#DDF2E5] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E5A42]">
                  CAREERS AT SKOOLMANTRA
                </span>

                <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816]">
                  Build Something
                  <span className="block text-[#0F8A64]">That Matters.</span>
                </h1>

                <p className="mt-4 max-w-[460px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
                  Join us in building technology that makes school management
                  smarter, simpler and better.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#opportunities"
                    style={{ color: "#FFFFFF" }}
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0B4E3B] px-6 font-sans text-[14.5px] font-semibold !text-white shadow-[0_8px_22px_rgba(11,78,59,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083B2C]"
                  >
                    <span>Explore Opportunities</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="#life"
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CBD5D1] bg-white px-5 font-sans text-[14.5px] font-semibold text-[#111816] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B4E3B]/40 hover:bg-[#F5FAF7]"
                  >
                    <PlayCircle
                      className="h-4 w-4 text-[#0B4E3B] transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>Life at SkoolMantra</span>
                  </a>
                </div>
              </div>

              {/* Right Authentic Workplace Photograph */}
              <div
                className={cn(
                  "relative lg:col-span-6 p-6 pt-0 lg:p-6 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
                  heroMounted
                    ? "scale-100 opacity-100"
                    : "scale-[0.97] opacity-0"
                )}
              >
                <SparkLeft className="hidden lg:block absolute top-8 left-1 z-20 h-7 w-7" />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#D4E8DD] bg-white shadow-[0_16px_40px_rgba(0,42,32,0.1)]">
                  <img
                    src="/images/careers-hero-team.jpg?v=1"
                    alt="SkoolMantra team collaborating in a bright modern office"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. More Than Just a Workplace. */}
      <section className="w-full bg-white py-8 sm:py-10">
        <div
          ref={workplaceReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[820px] px-4 sm:px-6 text-center transition-all duration-700 ease-out motion-reduce:transition-none",
            workplaceReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="flex items-center justify-center gap-2.5">
            <SparkLeft className="h-6 w-6 shrink-0" />
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-[#111816]">
              More Than Just a Workplace.
            </h2>
            <SparkRight className="h-6 w-6 shrink-0" />
          </div>
          <p className="mt-2.5 font-sans text-[15px] sm:text-[16px] text-[#4B5563]">
            A place where ideas are valued, curiosity is encouraged and people
            get the freedom to do their best work.
          </p>
        </div>
      </section>

      {/* 3. Why SkoolMantra? — Image Left + 2x2 Values Grid Right */}
      <section className="w-full bg-white py-8 sm:py-12">
        <div
          ref={whyReveal.ref}
          className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Team Photo */}
            <div
              className={cn(
                "lg:col-span-5 transition-all duration-700 ease-out motion-reduce:transition-none",
                whyReveal.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              )}
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] border border-[#E5EAE8] bg-[#F5F7F6] shadow-[0_12px_32px_rgba(0,42,32,0.07)]">
                <img
                  src="/images/about-school-campus.jpg"
                  alt="SkoolMantra mission in education"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right 2x2 Cards */}
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111816]">
                Why SkoolMantra?
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {WHY_CARDS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        transitionDelay: whyReveal.inView
                          ? `${idx * 80}ms`
                          : "0ms",
                      }}
                      className={cn(
                        "group flex h-full items-start gap-3.5 rounded-[18px] border border-[#E5EAE8] bg-white p-5 shadow-[0_4px_16px_rgba(0,42,32,0.03)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-[#0F8A64]/40 hover:shadow-[0_12px_28px_rgba(0,42,32,0.07)] motion-reduce:transition-none",
                        whyReveal.inView
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0"
                      )}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EA] text-[#0B4E3B] transition-colors duration-200 group-hover:bg-[#0B4E3B] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-[16.5px] font-bold text-[#111816]">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-sans text-[13.5px] leading-snug text-[#4B5563]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Perks & Benefits */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div
          ref={perksReveal.ref}
          className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-8"
        >
          <div className="rounded-[26px] border border-[#DCECE4] bg-[#EEF8F2] p-6 sm:p-10">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2.5">
                <SparkLeft className="h-6 w-6 shrink-0" />
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111816]">
                  Perks &amp; Benefits
                </h2>
                <SparkRight className="h-6 w-6 shrink-0" />
              </div>
              <p className="mt-1.5 font-heading text-[16px] font-bold text-[#1F2937]">
                We Make Work Better.
              </p>
            </div>

            {/* 8 Benefit Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PERKS_CARDS.map((perk, idx) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    style={{
                      transitionDelay: perksReveal.inView
                        ? `${idx * 55}ms`
                        : "0ms",
                    }}
                    className={cn(
                      "group flex h-full items-start gap-3 rounded-[18px] border border-[#DCECE4] bg-white p-5 shadow-[0_3px_12px_rgba(0,42,32,0.025)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-[#0F8A64]/40 hover:shadow-[0_12px_26px_rgba(0,42,32,0.07)] motion-reduce:transition-none",
                      perksReveal.inView
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    )}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EA] text-[#0B4E3B] transition-colors duration-200 group-hover:bg-[#0B4E3B] group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[15px] font-bold leading-snug text-[#111816]">
                        {perk.title}
                      </h3>
                      <p className="mt-1 font-sans text-[12.5px] leading-relaxed text-[#4B5563]">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* And There's More! Highlight Panel */}
            <div className="mt-6 rounded-[18px] border border-[#C6E5C5] bg-[#D8F0D6] p-5 sm:p-6">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
                <div className="flex items-center gap-3 shrink-0">
                  <Sparkles
                    className="h-6 w-6 text-[#0B4E3B]"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-[20px] font-bold text-[#111816]">
                    And There&apos;s More!
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden md:block h-12 w-px bg-[#0B4E3B]/20"
                />

                <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {MORE_PERKS.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 font-sans text-[13.5px] font-medium text-[#14352A]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#0B4E3B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Life at SkoolMantra — 3 Distinct Workplace Photographs */}
      <section id="life" className="w-full bg-white py-10 sm:py-14 scroll-mt-24">
        <div
          ref={lifeReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            lifeReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-1.5">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111816]">
                  Life at SkoolMantra
                </h2>
                <SparkRight className="h-5 w-5 -mt-3 shrink-0" />
              </div>
              <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                Ideas, teamwork, learning and moments worth remembering.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {LIFE_MOMENTS.map((photo) => (
                <div
                  key={photo.caption}
                  className="group relative aspect-[16/10.5] w-full overflow-hidden rounded-[20px] border border-[#E5EAE8] bg-[#F5F7F6] shadow-[0_8px_24px_rgba(0,42,32,0.06)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Find Your Opportunity — Future-Ready Job Listings Section */}
      <section
        id="opportunities"
        className="w-full bg-white py-6 sm:py-8 scroll-mt-24"
      >
        <div
          ref={opportunitiesReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            opportunitiesReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="rounded-[24px] border border-[#E5EAE8] bg-[#F7FAF8] p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111816]">
                  Find Your Opportunity
                </h2>
                <p className="mt-1.5 font-sans text-[14.5px] text-[#4B5563]">
                  Explore open positions and be part of our journey.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F5EA] px-3.5 py-1.5 font-sans text-[12.5px] font-bold text-[#144B37]">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{OPEN_ROLES.length} Open Positions</span>
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {OPEN_ROLES.map((role) => (
                <div
                  key={role.id}
                  className="flex h-full flex-col justify-between rounded-[20px] border border-[#DCECE4] bg-white p-6 shadow-[0_6px_22px_rgba(0,42,32,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:shadow-[0_14px_32px_rgba(0,42,32,0.08)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F5EA] px-3 py-1 font-sans text-[11.5px] font-bold text-[#0B5A3C]">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        <span>Remote</span>
                      </span>
                      <span className="rounded-full border border-[#DCECE4] bg-[#FAFDFB] px-3 py-1 font-sans text-[11.5px] font-semibold text-[#374151]">
                        {role.workMode}
                      </span>
                      <span className="rounded-full border border-[#DCECE4] bg-[#FAFDFB] px-3 py-1 font-sans text-[11.5px] font-semibold text-[#374151]">
                        {role.type}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl sm:text-2xl font-bold text-[#111816]">
                      {role.title}
                    </h3>
                    <p className="mt-1 font-sans text-[13px] font-semibold text-[#0F8A64]">
                      {role.department}
                    </p>

                    <div className="mt-5">
                      <p className="font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#6B7280]">
                        Responsibilities
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {role.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 font-sans text-[13.5px] leading-snug text-[#374151]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F8A64]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5">
                      <p className="font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#6B7280]">
                        Required Skills
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {role.skills.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-start gap-2 font-sans text-[13.5px] leading-snug text-[#374151]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F8A64]"
                              aria-hidden="true"
                            />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#EFEFEF] pt-5">
                    <a
                      href={role.applyHref}
                      style={{ color: "#FFFFFF" }}
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0B4E3B] px-6 font-sans text-[14px] font-semibold !text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#083B2C]"
                    >
                      <span>Apply Now</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Don't See the Right Role? — Get in Touch CTA */}
      <section className="w-full bg-white pt-4 pb-16 sm:pb-20">
        <div
          ref={ctaReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            ctaReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#084C3A] via-[#0A4A39] to-[#063629] px-7 py-9 sm:px-10 sm:py-10 text-white shadow-[0_16px_44px_rgba(0,42,32,0.18)]">
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] !text-white">
                  Don&apos;t See the Right Role?
                </h2>
                <p className="mt-1 font-sans text-[14.5px] text-[#CBE3DA]">
                  We&apos;d Still Love to Meet You.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden lg:block h-12 w-px bg-white/20"
              />

              <p className="max-w-[360px] font-sans text-[14.5px] leading-relaxed text-[#D8EBE3]">
                Have something special to bring to the team? Reach out and
                introduce yourself.
              </p>

              <Link
                href="/contact"
                className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#D8F3C8] px-6 font-sans text-[14.5px] font-bold text-[#0A3D2E] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C6ECAF] whitespace-nowrap"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
