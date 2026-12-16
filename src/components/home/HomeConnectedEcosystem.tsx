"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  IndianRupee,
  MessageSquare,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";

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
        stroke="#0F9D58"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface DepartmentItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  exploreIndex: number;
  delayMs: number;
}

const LEFT_DEPARTMENTS: DepartmentItem[] = [
  {
    id: "student-management",
    icon: Users,
    title: "Student Management",
    desc: "Admissions, student records and alumni.",
    exploreIndex: 0, // 01. Student Life
    delayMs: 120,
  },
  {
    id: "academics-learning",
    icon: GraduationCap,
    title: "Academics & Learning",
    desc: "Classes, attendance, homework and lessons.",
    exploreIndex: 2, // 03. Teaching & Learning
    delayMs: 220,
  },
  {
    id: "fees-finance",
    icon: IndianRupee,
    title: "Fees & Finance",
    desc: "Fee collection, payments and school accounts.",
    exploreIndex: 5, // 06. Money & Finance
    delayMs: 320,
  },
];

const RIGHT_DEPARTMENTS: DepartmentItem[] = [
  {
    id: "staff-hr",
    icon: UserCog,
    title: "Staff & HR",
    desc: "Staff records, payroll and workforce management.",
    exploreIndex: 4, // 05. Teachers & Staff
    delayMs: 160,
  },
  {
    id: "communication-engagement",
    icon: MessageSquare,
    title: "Communication & Engagement",
    desc: "Parents, teachers and school communication.",
    exploreIndex: 6, // 07. Communication & Engagement
    delayMs: 260,
  },
  {
    id: "campus-operations",
    icon: Building2,
    title: "Campus & Operations",
    desc: "Transport, library, hostel, labs and more.",
    exploreIndex: 1, // 02. Campus & Facilities
    delayMs: 360,
  },
];

const HUB_NODES = [
  { label: "Students", icon: Users, cx: 88, cy: 62, xPct: "24%", yPct: "17%" },
  { label: "Staff", icon: UserCog, cx: 272, cy: 62, xPct: "76%", yPct: "17%" },
  {
    label: "Academics",
    icon: GraduationCap,
    cx: 42,
    cy: 180,
    xPct: "11%",
    yPct: "50%",
  },
  {
    label: "Comms",
    icon: MessageSquare,
    cx: 318,
    cy: 180,
    xPct: "89%",
    yPct: "50%",
  },
  {
    label: "Finance",
    icon: IndianRupee,
    cx: 88,
    cy: 298,
    xPct: "24%",
    yPct: "83%",
  },
  {
    label: "Campus",
    icon: Building2,
    cx: 272,
    cy: 298,
    xPct: "76%",
    yPct: "83%",
  },
];

function navigateToExploreCategory(exploreIndex: number) {
  window.dispatchEvent(
    new CustomEvent<number>("skoolmantra:select-explore-category", {
      detail: exploreIndex,
    })
  );
  const target = document.getElementById("explore-school-os");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function DepartmentCard({
  item,
  inView,
  align,
}: {
  item: DepartmentItem;
  inView: boolean;
  align: "left" | "right";
}) {
  const Icon = item.icon;
  const hiddenTranslate =
    align === "left" ? "-translate-x-3 translate-y-2" : "translate-x-3 translate-y-2";

  return (
    <button
      type="button"
      onClick={() => navigateToExploreCategory(item.exploreIndex)}
      style={{ transitionDelay: inView ? `${item.delayMs}ms` : "0ms" }}
      className={`group flex w-full items-start gap-4 rounded-[20px] border border-[#E4EFE9] bg-white p-5 text-left shadow-[0_6px_22px_rgba(0,42,32,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F9D58]/45 hover:shadow-[0_14px_32px_rgba(15,138,78,0.11)] cursor-pointer motion-reduce:transition-none ${
        inView ? "translate-x-0 translate-y-0 opacity-100" : `${hiddenTranslate} opacity-0`
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#0F8A4E] transition-colors duration-200 group-hover:bg-[#0F8A4E] group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-[17px] font-bold leading-snug text-[#111816] group-hover:text-[#0F8A4E] transition-colors">
            {item.title}
          </h3>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#0F8A4E]"
            aria-hidden="true"
          />
        </div>
        <p className="mt-1 font-sans text-[13.5px] leading-relaxed text-[#526066]">
          {item.desc}
        </p>
      </div>
    </button>
  );
}

export function HomeConnectedEcosystem() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="The Connected School Ecosystem"
      className="relative w-full overflow-hidden border-t border-[#E8F2EC] bg-white py-18 sm:py-22 lg:py-26"
    >
      {/* Subtle Mint Ambient Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(167,243,208,0.55) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-4 sm:px-6 lg:px-[5%]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-full border border-[#D4EFE2] bg-[#E8F8F0] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42] transition-all duration-600 ease-out motion-reduce:transition-none ${
              inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#0F9D58]" aria-hidden="true" />
            <span>The Connected School Ecosystem</span>
          </div>

          <h2
            className={`mt-4 font-heading text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0F1D21] transition-all duration-700 ease-out motion-reduce:transition-none ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Every Department.{" "}
            <span className="text-[#0F9D58]">Finally in Sync.</span>
          </h2>

          <p
            style={{ transitionDelay: inView ? "140ms" : "0ms" }}
            className={`mx-auto mt-4 max-w-[620px] font-sans text-[15.5px] sm:text-[17px] leading-relaxed text-[#526066] transition-all duration-700 ease-out motion-reduce:transition-none ${
              inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            From the first admission to everyday school operations, every
            department works together through one connected system.
          </p>
        </div>

        {/* Ecosystem Layout: 3-col Desktop, Balanced 2-col Tablet, Stacked Mobile */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-7">
          {/* CENTRE VISUAL — Ordered first on mobile/tablet, center on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-4">
            <div
              className={`relative mx-auto aspect-square w-full max-w-[360px] transition-all duration-700 ease-out motion-reduce:transition-none ${
                inView ? "scale-100 opacity-100" : "scale-[0.92] opacity-0"
              }`}
            >
              {/* Soft Mint Radial Glow Behind Hub */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-br from-[#D1FAE5]/75 via-[#ECFDF5]/60 to-transparent blur-xl"
              />

              {/* SVG Connecting Lines & Orbital Ring with Draw Animation */}
              <svg
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                {/* Outer subtle dashed ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="138"
                  stroke="#B7E4C7"
                  strokeWidth="1.25"
                  strokeDasharray="4 5"
                  className="transition-opacity duration-700"
                  style={{ opacity: inView ? 0.9 : 0 }}
                />

                {/* Inner subtle ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="82"
                  stroke="#D1FAE5"
                  strokeWidth="1.5"
                />

                {/* 6 Thin Green Connecting Lines from Centre (180,180) to each Node */}
                {HUB_NODES.map((node, idx) => (
                  <line
                    key={node.label}
                    x1="180"
                    y1="180"
                    x2={node.cx}
                    y2={node.cy}
                    stroke="#0F9D58"
                    strokeOpacity="0.45"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeDasharray="160"
                    strokeDashoffset={inView ? 0 : 160}
                    style={{
                      transition: `stroke-dashoffset 850ms cubic-bezier(0.22, 1, 0.36, 1) ${
                        180 + idx * 80
                      }ms`,
                    }}
                  />
                ))}
              </svg>

              {/* 6 Interconnected Department Nodes */}
              {HUB_NODES.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.label}
                    style={{
                      left: node.xPct,
                      top: node.yPct,
                      transitionDelay: inView ? `${260 + idx * 60}ms` : "0ms",
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#CBEED7] bg-white text-[#0F8A4E] shadow-[0_6px_18px_rgba(15,138,78,0.12)] transition-all duration-500 ease-out motion-reduce:transition-none ${
                      inView ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    }`}
                    title={node.label}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                );
              })}

              {/* Centre Hub: SkoolMantra Logo + School Operating System */}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-[144px] w-[144px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#A7F3D0] bg-white px-3 text-center shadow-[0_16px_44px_rgba(15,138,78,0.18)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5]">
                  <BrandMark className="h-6 w-6" />
                </div>
                <p className="mt-2 font-heading text-[14.5px] font-extrabold leading-none text-[#0F1D21]">
                  SkoolMantra
                </p>
                <p className="mt-1 font-sans text-[10px] font-semibold leading-tight text-[#0F8A4E]">
                  School Operating
                  <br />
                  System
                </p>
              </div>
            </div>
          </div>

          {/* LEFT COLUMN — 3 Department Cards */}
          <div className="order-2 grid grid-cols-1 gap-4 md:grid-cols-2 lg:order-1 lg:col-span-4 lg:grid-cols-1">
            {LEFT_DEPARTMENTS.map((item) => (
              <DepartmentCard
                key={item.id}
                item={item}
                inView={inView}
                align="left"
              />
            ))}
          </div>

          {/* RIGHT COLUMN — 3 Department Cards */}
          <div className="order-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:order-3 lg:col-span-4 lg:grid-cols-1">
            {RIGHT_DEPARTMENTS.map((item) => (
              <DepartmentCard
                key={item.id}
                item={item}
                inView={inView}
                align="right"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
