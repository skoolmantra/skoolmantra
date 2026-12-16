"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  CalendarCheck,
  Car,
  Check,
  CheckCircle2,
  FileText,
  GraduationCap,
  Grid2x2,
  IndianRupee,
  MessageCircle,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";

const APP_FEATURES = [
  {
    icon: CalendarCheck,
    title: "Attendance",
    desc: "View & track attendance in real time",
  },
  {
    icon: BookOpen,
    title: "Homework",
    desc: "Get and submit homework easily",
  },
  {
    icon: Calendar,
    title: "Timetable",
    desc: "Access daily and weekly schedules",
  },
  {
    icon: IndianRupee,
    title: "Fees",
    desc: "Pay fees online and view receipts",
  },
  {
    icon: FileText,
    title: "Exams & Results",
    desc: "Check exam schedules and results",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    desc: "Stay connected with teachers and school",
  },
  {
    icon: Bell,
    title: "Notices & Updates",
    desc: "Get important announcements instantly",
  },
  {
    icon: Bus,
    title: "Transport",
    desc: "Track bus routes, pickup & drop updates",
  },
  {
    icon: Users,
    title: "PTM & Meetings",
    desc: "Book and manage parent-teacher meetings",
  },
  {
    icon: Grid2x2,
    title: "And Much More",
    desc: "Access more school services in one app",
  },
];

const ROLE_CARDS = [
  {
    title: "For Students",
    icon: GraduationCap,
    bg: "bg-[#EEF9F3]",
    border: "border-[#D7EFE1]",
    iconBg: "bg-[#0F8A64]",
    checkColor: "text-[#0F8A64]",
    items: [
      "View attendance & timetable",
      "Get homework & study material",
      "Check exam results",
      "Receive school updates",
    ],
  },
  {
    title: "For Parents",
    icon: Users,
    bg: "bg-[#FDF7EA]",
    border: "border-[#F4E4C3]",
    iconBg: "bg-[#D9822B]",
    checkColor: "text-[#D9822B]",
    items: [
      "Track child's progress",
      "Pay fees online & download receipts",
      "Get real-time attendance alerts",
      "Book PTM & stay updated",
    ],
  },
  {
    title: "For Teachers",
    icon: BookOpen,
    bg: "bg-[#EDF8FA]",
    border: "border-[#D0ECF2]",
    iconBg: "bg-[#1B8A9C]",
    checkColor: "text-[#1B8A9C]",
    items: [
      "Mark attendance on the go",
      "Assign homework & assessments",
      "Enter marks & track progress",
      "Communicate with parents",
    ],
  },
  {
    title: "For Administrators",
    icon: Building2,
    bg: "bg-[#F3F0FA]",
    border: "border-[#E1D8F4]",
    iconBg: "bg-[#6D4CC2]",
    checkColor: "text-[#6D4CC2]",
    items: [
      "Get a school-wide overview",
      "Track admissions, fees & attendance",
      "Manage staff & approvals",
      "Access key reports & analytics",
    ],
  },
  {
    title: "For Drivers",
    icon: Car,
    bg: "bg-[#EEF6FC]",
    border: "border-[#D2E6F7]",
    iconBg: "bg-[#2574B8]",
    checkColor: "text-[#2574B8]",
    items: [
      "View assigned routes & schedules",
      "Get student pickup/drop lists",
      "Update trip status in real time",
      "Share live location (if enabled)",
    ],
  },
];

const HERO_HIGHLIGHTS = [
  { icon: Smartphone, label: "One App\nfor Everyone" },
  { icon: RefreshCw, label: "Real-time\nUpdates" },
  { icon: ShieldCheck, label: "Secure\n& Reliable" },
  { icon: Zap, label: "Fast\n& Easy to Use" },
];

const COMMUNITY_ROLES = [
  { icon: GraduationCap, label: "Students" },
  { icon: Users, label: "Parents" },
  { icon: BookOpen, label: "Teachers" },
  { icon: Building2, label: "Administrators" },
  { icon: Car, label: "Drivers" },
];

function Reveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function MobileAppsPageClient() {
  return (
    <div className="w-full bg-white overflow-x-clip">
      {/* 1. Hero — Your School. Right in Your Pocket. */}
      <section className="relative w-full bg-gradient-to-b from-[#F2FAF6] via-[#F7FCF9] to-white pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 h-[380px] w-[380px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(15,138,100,0.16) 0%, rgba(255,255,255,0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <Reveal immediate delay={0}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  Mobile App
                </span>
              </Reveal>

              <Reveal immediate delay={80}>
                <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816]">
                  <span className="block">Your School.</span>
                  <span className="block">
                    Right in <span className="text-[#0F8A64]">Your Pocket.</span>
                  </span>
                </h1>
              </Reveal>

              <Reveal immediate delay={150}>
                <p className="mt-4 max-w-[500px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
                  The SkoolMantra mobile app brings your entire school ecosystem
                  together — students, parents, teachers, administrators and
                  drivers, all in one place.
                </p>
              </Reveal>

              <Reveal immediate delay={220}>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#coming-soon"
                    style={{ color: "#FFFFFF" }}
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0B4E3B] px-6 font-sans text-[14.5px] font-semibold !text-white shadow-[0_8px_22px_rgba(11,78,59,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083B2C] hover:shadow-[0_12px_28px_rgba(11,78,59,0.28)]"
                  >
                    <Rocket
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Coming Soon</span>
                  </a>

                  <a
                    href="#features"
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0B4E3B]/35 bg-white px-6 font-sans text-[14.5px] font-semibold text-[#0B4E3B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B4E3B]/60 hover:bg-[#EBF6F1]"
                  >
                    <span>Explore App Features</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </Reveal>

              {/* 4 Mini Highlights — Staggered Entrance */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 sm:divide-x sm:divide-[#DCECE4] gap-y-4">
                {HERO_HIGHLIGHTS.map((h, idx) => {
                  const Icon = h.icon;
                  return (
                    <Reveal
                      key={h.label}
                      immediate
                      delay={280 + idx * 75}
                      className="flex flex-col items-center text-center px-2"
                    >
                      <Icon
                        className="h-5 w-5 text-[#0F8A64]"
                        aria-hidden="true"
                      />
                      <p className="mt-2 whitespace-pre-line font-sans text-[12px] font-semibold leading-snug text-[#1F2937]">
                        {h.label}
                      </p>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* Right: Single Upright Front-Facing Transparent Smartphone */}
            <div className="lg:col-span-6">
              <Reveal immediate delay={160}>
                <div className="relative mx-auto flex max-w-[460px] flex-col items-center justify-center py-2">
                  <img
                    src="/images/mobile-hero-front-phone.png?v=1"
                    alt="Front-facing SkoolMantra mobile app smartphone displaying Attendance, Timetable, Homework, Fees and Notices"
                    className="relative z-10 w-full max-w-[250px] sm:max-w-[285px] lg:max-w-[305px] h-auto object-contain drop-shadow-[0_24px_42px_rgba(0,42,32,0.16)] transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                  />
                  {/* Subtle Ground Contact Shadow */}
                  <div
                    aria-hidden="true"
                    className="mt-1 h-4 w-[58%] rounded-full bg-[#083D2F]/14 blur-md"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. One App. Made for Everyone. */}
      <section className="w-full bg-[#F4FBF7] border-y border-[#E3F1EA] py-14 lg:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#DFF3E8] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
                One App. Made for Everyone.
              </span>
              <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#111816]">
                A Connected Experience for Every Role in{" "}
                <span className="text-[#0F8A64]">Your School.</span>
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-relaxed text-[#4B5563]">
                A single, unified app with role-based access, designed to meet
                the unique needs of every member of your school community.
              </p>
            </Reveal>

            {/* Visual Community Group of All 5 School Roles */}
            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="relative mx-auto w-full max-w-[720px] pb-6">
                  <div className="rounded-[28px] border border-[#DCECE4] bg-white p-2.5 shadow-[0_18px_44px_rgba(0,42,32,0.08)]">
                    <div className="relative aspect-[16/8.6] w-full overflow-hidden rounded-[20px] bg-[#EEF8F3]">
                      <Image
                        src="/images/mobile-app-roles.jpg"
                        alt="Indian school student, parent, teacher, administrator and bus driver"
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02] motion-reduce:hover:scale-100"
                      />
                    </div>
                  </div>

                  {/* 5 Overlapping White Role Pills along the bottom edge */}
                  <div className="relative z-10 -mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-3">
                    {COMMUNITY_ROLES.map((r, idx) => {
                      const Icon = r.icon;
                      return (
                        <Reveal
                          key={r.label}
                          delay={180 + idx * 60}
                          className="inline-flex"
                        >
                          <div className="group inline-flex items-center gap-1.5 rounded-full border border-[#D4E9DE] bg-white px-4 py-2 shadow-[0_8px_20px_rgba(0,42,32,0.09)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:shadow-[0_12px_24px_rgba(0,42,32,0.12)]">
                            <Icon
                              className="h-3.5 w-3.5 text-[#0F8A64] transition-transform duration-200 group-hover:scale-110"
                              aria-hidden="true"
                            />
                            <span className="font-sans text-[12.5px] font-bold text-[#111816]">
                              {r.label}
                            </span>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. App Features — Clean Compact Icon Grid */}
      <section
        id="features"
        className="w-full bg-white py-14 lg:py-20 scroll-mt-24"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="inline-block rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
              App Features
            </span>
            <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#111816]">
              Explore What You Can Do on the App
            </h2>
            <p className="mt-2 font-sans text-[15.5px] text-[#4B5563]">
              All the essential school activities, right at your fingertips.
            </p>
          </Reveal>

          <div className="mt-11 grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {APP_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={idx * 45}>
                  <div className="group flex items-start gap-3.5 rounded-2xl p-2 -m-2 transition-all duration-200 hover:bg-[#F5FBF8]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F6EF] text-[#0B4E3B] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#0F8A64] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[16px] font-bold text-[#111816]">
                        {feat.title}
                      </h3>
                      <p className="mt-1 font-sans text-[13px] leading-snug text-[#4B5563]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. A Closer Look — Studio 5-Phone Showcase + Highlights */}
      <section className="w-full bg-[#F2FAF6] border-y border-[#E3F1EA] py-14 lg:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Studio-Rendered 5-Phone Fanned Showcase (Transparent PNG) */}
            <Reveal className="lg:col-span-7">
              <div className="relative mx-auto w-full max-w-[760px]">
                <img
                  src="/images/mobile-five-phones.png?v=2"
                  alt="SkoolMantra mobile app screens showing Home, Attendance, Fees, Transport and Messages"
                  className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(0,42,32,0.12)] transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                />
              </div>
            </Reveal>

            {/* Right: Copy + 4 Elevated Highlight Rows */}
            <div className="lg:col-span-5">
              <Reveal>
                <span className="inline-block rounded-full bg-[#DFF3E8] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
                  A Closer Look
                </span>
                <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#111816]">
                  A Simple, Modern and Powerful App.
                </h2>
                <p className="mt-4 font-sans text-[16px] leading-relaxed text-[#4B5563]">
                  A clean and intuitive experience that keeps your school life
                  organised, informed and always within reach.
                </p>
              </Reveal>

              <ul className="mt-7 space-y-3">
                {[
                  "Role-based & personalised dashboard",
                  "Real-time information and notifications",
                  "Clean, simple and easy to use",
                  "Designed for the entire school community",
                ].map((bullet, idx) => (
                  <Reveal key={bullet} delay={100 + idx * 70}>
                    <li className="flex items-center gap-3 rounded-2xl border border-[#DCECE4] bg-white/95 px-4 py-3 font-sans text-[14.5px] font-medium text-[#1F2937] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/35 hover:shadow-[0_10px_22px_rgba(0,42,32,0.07)]">
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#0F8A64]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Made for Every Role — 5 Role Cards */}
      <section className="w-full bg-white py-14 lg:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="inline-block rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
              Made for Every Role
            </span>
            <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#111816]">
              How SkoolMantra App Works for You.
            </h2>
          </Reveal>

          <div className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ROLE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={idx * 70} className="h-full">
                  <div
                    className={`group h-full rounded-[20px] border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(0,42,32,0.08)] ${card.bg} ${card.border}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-105 ${card.iconBg}`}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-[16px] font-bold text-[#111816]">
                        {card.title}
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {card.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-sans text-[13px] leading-snug text-[#374151]"
                        >
                          <Check
                            className={`mt-1 h-3.5 w-3.5 shrink-0 ${card.checkColor}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Coming Soon on Android & iOS — Original Sleek Banner with Large Phone Popping Out */}
      <section
        id="coming-soon"
        className="w-full bg-white pt-6 lg:pt-10 pb-14 lg:pb-18 scroll-mt-24"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative rounded-[28px] bg-[#083D2F] text-white shadow-[0_24px_60px_rgba(0,42,32,0.22)]">
              {/* Subtle Ambient Emerald Glow (clipped inside inner layer) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
              >
                <div
                  className="absolute -top-24 -left-24 h-[320px] w-[320px] rounded-full opacity-25 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(22,199,132,0.6) 0%, rgba(8,61,47,0) 70%)",
                  }}
                />
              </div>

              <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 px-8 py-8 sm:px-12 sm:py-9 lg:py-10">
                {/* Left Copy + Store Cards */}
                <div className="lg:col-span-8 flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-10">
                  <div>
                    <p className="font-heading text-[18px] sm:text-[20px] font-semibold text-[#CBE6DC]">
                      Coming Soon on
                    </p>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] !text-white">
                      Android &amp; iOS
                    </h2>
                    <p className="mt-2 max-w-[360px] font-sans text-[14px] leading-relaxed text-[#D0E6DD]">
                      The SkoolMantra mobile app will be available soon on both
                      platforms.
                    </p>
                  </div>

                  {/* Authentic Android & iOS Store Badges */}
                  <div className="xl:border-l xl:border-white/20 xl:pl-8 flex flex-wrap items-center gap-3.5">
                    <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#111816] shadow-lg transition-transform duration-150 hover:-translate-y-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 fill-current text-[#0F8A64]"
                      >
                        <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                      </svg>
                      <div className="leading-tight">
                        <p className="font-heading text-[14px] font-bold">
                          Android App
                        </p>
                        <p className="font-sans text-[11px] text-[#0F8A64] font-semibold">
                          Coming Soon
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#111816] shadow-lg transition-transform duration-150 hover:-translate-y-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 fill-current text-[#111816]"
                      >
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.114 1.85-1 2.97 1.07.08 2.15-.53 2.82-1.34z" />
                      </svg>
                      <div className="leading-tight">
                        <p className="font-heading text-[14px] font-bold">
                          iOS App
                        </p>
                        <p className="font-sans text-[11px] text-[#0F8A64] font-semibold">
                          Coming Soon
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Large Smartphone Extending Outside Top & Bottom of the Box */}
                <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
                  <img
                    src="/images/mobile-coming-soon-phone.png?v=2"
                    alt="SkoolMantra School App coming soon on Android and iOS"
                    className="w-[240px] sm:w-[280px] lg:w-[340px] h-auto object-contain lg:-my-20 drop-shadow-[0_24px_44px_rgba(0,0,0,0.4)]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
