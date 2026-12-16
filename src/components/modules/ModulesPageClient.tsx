"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
import {
  ArrowRight,
  Award,
  BarChart3,
  BedDouble,
  Bell,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  CalendarCheck,
  Cctv,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Fingerprint,
  GraduationCap,
  Grid2x2,
  HeartPulse,
  HelpCircle,
  IndianRupee,
  Layers,
  Library,
  Lock,
  Megaphone,
  MessageSquare,
  Package,
  Plus,
  QrCode,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
  Utensils,
  Wallet,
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
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function getModuleIcon(
  title: string,
  category: string
): React.ComponentType<{ className?: string }> {
  const t = title.toLowerCase();
  if (t.includes("admission")) return UserPlus;
  if (t.includes("attendance")) return CalendarCheck;
  if (t.includes("health")) return HeartPulse;
  if (t.includes("id card")) return CreditCard;
  if (t.includes("alumni")) return Award;
  if (t.includes("student")) return Users;
  if (t.includes("timetable")) return Calendar;
  if (t.includes("homework") || t.includes("diary") || t.includes("study")) return BookOpen;
  if (t.includes("lesson") || t.includes("syllabus")) return Layers;
  if (t.includes("exam") || t.includes("mark") || t.includes("report") || t.includes("quiz")) return ClipboardCheck;
  if (t.includes("fee") || t.includes("account") || t.includes("money") || t.includes("concession")) return IndianRupee;
  if (t.includes("payroll") || t.includes("salary")) return Wallet;
  if (t.includes("staff") || t.includes("hr") || t.includes("leave")) return UserCheck;
  if (t.includes("transport") || t.includes("bus")) return Bus;
  if (t.includes("hostel")) return BedDouble;
  if (t.includes("library")) return Library;
  if (t.includes("inventory") || t.includes("store")) return Package;
  if (t.includes("canteen")) return Utensils;
  if (t.includes("notice") || t.includes("broadcast") || t.includes("announcement")) return Megaphone;
  if (t.includes("message") || t.includes("chat") || t.includes("whatsapp") || t.includes("sms")) return MessageSquare;
  if (t.includes("ai") || t.includes("smart") || t.includes("insight")) return Sparkles;
  if (t.includes("export") || t.includes("excel")) return FileSpreadsheet;
  if (t.includes("role") || t.includes("permission") || t.includes("security") || t.includes("audit")) return ShieldCheck;
  if (t.includes("certificate") || t.includes("letter")) return FileText;
  if (t.includes("campus") || t.includes("visitor") || t.includes("gate")) return Building2;
  if (t.includes("analytic") || t.includes("dashboard")) return BarChart3;

  switch (category) {
    case "Student Management":
      return Users;
    case "Academics & Learning":
      return GraduationCap;
    case "Examination & Assessment":
      return ClipboardCheck;
    case "Fees & Finance":
      return IndianRupee;
    case "Staff & HR":
      return UserCheck;
    case "Campus & Operations":
      return Building2;
    case "Communication & Engagement":
      return Bell;
    case "AI & Intelligence":
      return Sparkles;
    case "Platform & Administration":
      return Lock;
    default:
      return Settings;
  }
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

const HERO_TILES = [
  { label: "Students", icon: Users, color: "text-[#2563EB]", bg: "bg-[#EFF6FF]", rot: "-rotate-6" },
  { label: "Admissions", icon: UserPlus, color: "text-[#D97706]", bg: "bg-[#FFFBEB]", rot: "rotate-3" },
  { label: "Academics", icon: GraduationCap, color: "text-[#0F8A64]", bg: "bg-[#ECFDF5]", rot: "-rotate-3" },
  { label: "Exams", icon: FileText, color: "text-[#7C3AED]", bg: "bg-[#F5F3FF]", rot: "rotate-6" },
  { label: "Homework", icon: BookOpen, color: "text-[#EA580C]", bg: "bg-[#FFF7ED]", rot: "-rotate-3" },
  { label: "Fees & Finance", icon: IndianRupee, color: "text-[#CA8A04]", bg: "bg-[#FEFCE8]", rot: "rotate-3" },
  { label: "Attendance", icon: CalendarCheck, color: "text-[#0D9488]", bg: "bg-[#F0FDFA]", rot: "-rotate-6" },
  { label: "Transport", icon: Bus, color: "text-[#16A34A]", bg: "bg-[#F0FDF4]", rot: "rotate-3" },
  { label: "Library", icon: Library, color: "text-[#9333EA]", bg: "bg-[#FAF5FF]", rot: "-rotate-3" },
  { label: "Timetable", icon: Calendar, color: "text-[#0F8A64]", bg: "bg-[#ECFDF5]", rot: "rotate-2" },
  { label: "Lesson Plans", icon: Layers, color: "text-[#C026D3]", bg: "bg-[#FDF4FF]", rot: "-rotate-3" },
  { label: "Study Material", icon: BookOpen, color: "text-[#2563EB]", bg: "bg-[#EFF6FF]", rot: "rotate-3" },
  { label: "Communication", icon: Megaphone, color: "text-[#7C3AED]", bg: "bg-[#F5F3FF]", rot: "-rotate-6" },
  { label: "Inventory", icon: Package, color: "text-[#D97706]", bg: "bg-[#FFFBEB]", rot: "rotate-3" },
  { label: "Staff & HR", icon: Users, color: "text-[#0F8A64]", bg: "bg-[#ECFDF5]", rot: "-rotate-3" },
  { label: "Hostel", icon: BedDouble, color: "text-[#2563EB]", bg: "bg-[#EFF6FF]", rot: "rotate-6" },
  { label: "Canteen", icon: Utensils, color: "text-[#EA580C]", bg: "bg-[#FFF7ED]", rot: "-rotate-3" },
  { label: "Certificates", icon: Award, color: "text-[#CA8A04]", bg: "bg-[#FEFCE8]", rot: "rotate-3" },
  { label: "ID Cards", icon: CreditCard, color: "text-[#2563EB]", bg: "bg-[#EFF6FF]", rot: "-rotate-3" },
  { label: "Alumni", icon: GraduationCap, color: "text-[#C026D3]", bg: "bg-[#FDF4FF]", rot: "rotate-6" },
  { label: "Reports", icon: BarChart3, color: "text-[#2563EB]", bg: "bg-[#EFF6FF]", rot: "-rotate-3" },
];

interface ModuleEntry {
  title: string;
  desc: string;
  category: string;
}

const CATEGORIES = [
  {
    name: "Student Management",
    icon: Users,
    desc: "Explore tools for managing your students from admission to alumni.",
  },
  {
    name: "Academics & Learning",
    icon: GraduationCap,
    desc: "Streamline timetables, homework, lesson plans and classroom learning.",
  },
  {
    name: "Examination & Assessment",
    icon: ClipboardCheck,
    desc: "Schedule exams, record marks and publish board-aligned report cards.",
  },
  {
    name: "Fees & Finance",
    icon: IndianRupee,
    desc: "Automate fee ledgers, receipts, concessions and institutional accounts.",
  },
  {
    name: "Staff & HR",
    icon: Users,
    desc: "Manage staff profiles, attendance, leave requests and monthly payroll.",
  },
  {
    name: "Campus & Operations",
    icon: Building2,
    desc: "Run transport, hostel, library, inventory, canteen and visitor logs.",
  },
  {
    name: "Communication & Engagement",
    icon: Megaphone,
    desc: "Keep parents, teachers and students aligned with instant updates.",
  },
  {
    name: "AI & Intelligence",
    icon: Sparkles,
    desc: "Get instant answers, smart exports and predictive school insights.",
  },
  {
    name: "Platform & Administration",
    icon: Settings,
    desc: "Control roles, permissions, multi-campus governance and audit trails.",
  },
] as const;

const CORE_MODULES: ModuleEntry[] = [
  // 1. Student Management (6)
  { title: "Student Information", desc: "Maintain complete student profiles, records and documents in one place.", category: "Student Management" },
  { title: "Admission CRM", desc: "Manage enquiries, applications and the complete admission journey.", category: "Student Management" },
  { title: "Attendance", desc: "Track and manage student attendance with multiple methods (QR, Biometric, App).", category: "Student Management" },
  { title: "Health Records", desc: "Maintain student health details, medical history and wellness records.", category: "Student Management" },
  { title: "ID Cards", desc: "Design, generate and print secure ID cards for students and staff.", category: "Student Management" },
  { title: "Alumni & Reunions", desc: "Stay connected with your alumni and build a strong school community.", category: "Student Management" },

  // 2. Academics & Learning (7)
  { title: "Timetable", desc: "Build clash-free class and teacher timetables across wings and sessions.", category: "Academics & Learning" },
  { title: "Homework & Assignments", desc: "Assign daily homework, track submissions and share teacher feedback.", category: "Academics & Learning" },
  { title: "Lesson Plans", desc: "Plan chapter-wise teaching schedules and track syllabus progress.", category: "Academics & Learning" },
  { title: "Study Material", desc: "Share notes, worksheets and digital resources securely by class.", category: "Academics & Learning" },
  { title: "Classroom Management", desc: "Organise sections, class teachers, subject allocations and substitutions.", category: "Academics & Learning" },
  { title: "Syllabus Tracker", desc: "Monitor term-wise curriculum completion across subjects and teachers.", category: "Academics & Learning" },
  { title: "Academic Calendar", desc: "Publish holidays, exam windows and school events for the full session.", category: "Academics & Learning" },

  // 3. Examination & Assessment (5)
  { title: "Exam Scheduling", desc: "Create date sheets, seating plans and invigilation duties effortlessly.", category: "Examination & Assessment" },
  { title: "Marks & Grading", desc: "Fast teacher marks entry with configurable board grading scales.", category: "Examination & Assessment" },
  { title: "Report Cards", desc: "Generate clean, printable and digital report cards in bulk.", category: "Examination & Assessment" },
  { title: "Online Assessments", desc: "Conduct practice quizzes and objective assessments seamlessly.", category: "Examination & Assessment" },
  { title: "Performance Analytics", desc: "Identify subject trends and students needing academic support early.", category: "Examination & Assessment" },

  // 4. Fees & Finance (4)
  { title: "Fee Structures & Ledgers", desc: "Configure tuition heads, installments and student-wise fee ledgers.", category: "Fees & Finance" },
  { title: "Online Fee Collection", desc: "Collect fees digitally with instant numbered receipts and dues tracking.", category: "Fees & Finance" },
  { title: "Concessions & Scholarships", desc: "Manage sibling discounts, waivers and scholarships with full audit visibility.", category: "Fees & Finance" },
  { title: "Expense & Accounts", desc: "Track school expenses, vouchers and financial summaries cleanly.", category: "Fees & Finance" },

  // 5. Staff & HR (4)
  { title: "Staff Directory", desc: "Centralised employee records, qualifications, documents and departments.", category: "Staff & HR" },
  { title: "Staff Attendance", desc: "Track daily staff check-ins via app, QR or biometric sync.", category: "Staff & HR" },
  { title: "Leave Management", desc: "Handle leave requests, balances and principal approvals digitally.", category: "Staff & HR" },
  { title: "Payroll & Payslips", desc: "Process monthly salaries, deductions and downloadable payslips.", category: "Staff & HR" },

  // 6. Campus & Operations (7)
  { title: "Transport & Bus Routes", desc: "Manage bus routes, stops, vehicle records and student allocations.", category: "Campus & Operations" },
  { title: "Hostel Management", desc: "Handle rooms, wardens, residential attendance and boarding records.", category: "Campus & Operations" },
  { title: "Library Management", desc: "Catalogue books, issue/return tracking and fine management.", category: "Campus & Operations" },
  { title: "Inventory & Store", desc: "Track school stock, uniforms, lab supplies and purchase requests.", category: "Campus & Operations" },
  { title: "Canteen & Mess", desc: "Organise meal plans, daily menus and campus canteen operations.", category: "Campus & Operations" },
  { title: "Visitor Gate Pass", desc: "Log campus visitors, purpose of visit and gate passes securely.", category: "Campus & Operations" },
  { title: "Certificates & Letterhead", desc: "Generate Transfer Certificates, Bonafides and official letters.", category: "Campus & Operations" },

  // 7. Communication & Engagement (4)
  { title: "Parent Circulars & Notices", desc: "Send targeted notices to classes, sections or the entire school.", category: "Communication & Engagement" },
  { title: "SMS & WhatsApp Alerts", desc: "Deliver instant attendance, fee and emergency alerts to parents.", category: "Communication & Engagement" },
  { title: "PTM Scheduler", desc: "Coordinate parent-teacher meeting slots and attendance smoothly.", category: "Communication & Engagement" },
  { title: "Event Calendar", desc: "Share upcoming competitions, cultural days and campus events.", category: "Communication & Engagement" },

  // 8. AI & Intelligence (3)
  { title: "SkoolMantra AI Assistant", desc: "Ask questions about your school in plain language and get instant answers.", category: "AI & Intelligence" },
  { title: "Smart Reports & Exports", desc: "Generate ready-to-share Excel and PDF reports in seconds.", category: "AI & Intelligence" },
  { title: "Predictive Insights", desc: "Surface attendance dips, fee trends and operational highlights early.", category: "AI & Intelligence" },

  // 9. Platform & Administration (2)
  { title: "Role-Based Access Control", desc: "Granular permissions scoped by role, department and academic session.", category: "Platform & Administration" },
  { title: "Multi-Campus & Audit Logs", desc: "Unified oversight across branches with complete activity audit trails.", category: "Platform & Administration" },
];

const MODULE_FAQS = [
  {
    q: "Do we need to use all the modules?",
    a: "No. You can start with the core modules your school needs most—like Admissions, Attendance and Fees—and activate additional modules whenever you're ready.",
  },
  {
    q: "Are there any paid add-ons?",
    a: "Core School OS modules are designed to work together without hidden bolt-on complexity. Final plan details are confirmed transparently during your demo.",
  },
  {
    q: "Do the modules share data with each other?",
    a: "Yes. Enter a student once and every connected module—attendance, fees, exams, transport and parent communication—stays automatically in sync.",
  },
  {
    q: "Does it work in Hindi or other regional languages?",
    a: "SkoolMantra is built for Indian schools with English and Hindi support, and expanding regional language capabilities.",
  },
  {
    q: "Is there a mobile app?",
    a: "Yes, the SkoolMantra Mobile App for students, parents, teachers, administrators and drivers is launching soon on Android and iOS.",
  },
  {
    q: "Can you add a module if we need something specific?",
    a: "We continuously build based on real school feedback. Share your institution's workflow requirements during your demo and our team will guide you.",
  },
];

const PAGE_SIZE = 6;

export function ModulesPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    "All Modules"
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const m of CORE_MODULES) {
      map[m.category] = (map[m.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CORE_MODULES.filter((m) => {
      const catMatch =
        selectedCategory === "All Modules" || m.category === selectedCategory;
      const queryMatch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.desc.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, search]);

  const totalPages = Math.max(1, Math.ceil(filteredModules.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleModules = filteredModules.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeCategoryMeta = CATEGORIES.find(
    (c) => c.name === selectedCategory
  );

  const [heroMounted, setHeroMounted] = useState(false);
  useEffect(() => {
    setHeroMounted(true);
  }, []);

  const explorerReveal = useInView(0.08);
  const additionalReveal = useInView(0.12);
  const ctaReveal = useInView(0.14);
  const faqReveal = useInView(0.12);

  const scrollToExplorer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("modules-explorer");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full bg-white overflow-x-clip">
      <style>{`
        @keyframes modulesFloatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes modulesGridFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .modules-float-tile {
          animation: modulesFloatGentle 5.5s ease-in-out infinite;
        }
        .modules-grid-fade {
          animation: modulesGridFade 260ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .modules-float-tile,
          .modules-grid-fade {
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. Hero — One School, All Connected. */}
      <section className="relative w-full bg-gradient-to-b from-[#F5FCF9] via-white to-[#F7FBF9] pt-10 pb-12 sm:pt-12 sm:pb-16 overflow-hidden">
        {/* Soft Mint Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(167,243,208,0.65) 0%, rgba(255,255,255,0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className={cn(
              "font-heading text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816] transition-all duration-600 ease-out motion-reduce:transition-none",
              heroMounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            One School,{" "}
            <span className="text-[#0F9D6E]">All Connected.</span>
          </h1>
          <p
            className={cn(
              "mx-auto mt-3.5 max-w-[620px] font-sans text-[16px] sm:text-[17.5px] text-[#4B5563] transition-all duration-600 delay-100 ease-out motion-reduce:transition-none",
              heroMounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            Every essential school operation, working together in one seamless
            platform.
          </p>

          <div
            className={cn(
              "mt-6 flex justify-center transition-all duration-600 delay-150 ease-out motion-reduce:transition-none",
              heroMounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            <a
              href="#modules-explorer"
              onClick={scrollToExplorer}
              style={{ color: "#FFFFFF" }}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0F9D6E] px-8 font-sans text-[15px] font-semibold !text-white shadow-[0_8px_24px_rgba(15,157,110,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B7C57] hover:shadow-[0_12px_28px_rgba(15,157,110,0.34)]"
            >
              <span>Explore Modules</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Organized Floating Module Tiles Showcase */}
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 max-w-[1140px] mx-auto">
            {HERO_TILES.map((tile, idx) => {
              const Icon = tile.icon;
              const shouldFloat = idx % 3 === 0;
              return (
                <a
                  key={tile.label}
                  href="#modules-explorer"
                  onClick={scrollToExplorer}
                  style={{
                    transitionDelay: heroMounted ? `${100 + idx * 25}ms` : "0ms",
                    animationDelay: shouldFloat ? `${(idx % 5) * 0.6}s` : undefined,
                  }}
                  className={cn(
                    "group flex w-[96px] sm:w-[108px] flex-col items-center justify-center rounded-[18px] border border-[#E3EFE9] bg-white/95 px-2.5 py-3 shadow-[0_8px_22px_rgba(0,42,32,0.05)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#0F9D6E]/40 hover:shadow-[0_14px_30px_rgba(15,157,110,0.14)] motion-reduce:transition-none",
                    shouldFloat && "modules-float-tile",
                    heroMounted
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  )}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${tile.bg} ${tile.color}`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 font-sans text-[11px] font-bold text-[#111816] text-center leading-tight">
                    {tile.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Modules Explorer — Everything Your School Needs. Find It Here. */}
      <section
        id="modules-explorer"
        className="w-full bg-white py-14 lg:py-18 scroll-mt-24"
      >
        <div
          ref={explorerReveal.ref}
          className={cn(
            "mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out motion-reduce:transition-none",
            explorerReveal.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
              <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
              Explore Modules
            </span>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] text-[#111816]">
              Everything Your School Needs.{" "}
              <span className="text-[#0F8A64]">Find It Here.</span>
            </h2>
            <p className="mt-2.5 font-sans text-[16px] text-[#4B5563]">
              Explore a complete range of tools designed to simplify every part
              of school management.
            </p>
          </div>

          {/* Explorer Shell */}
          <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E5EAE8] bg-white shadow-[0_16px_48px_rgba(0,42,32,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Sidebar */}
              <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#EAEAEA] bg-[#FAFDFB] p-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search modules..."
                    aria-label="Search modules"
                    className="h-10 w-full rounded-xl border border-[#DCE8E3] bg-white pl-10 pr-3 font-sans text-[13.5px] text-[#111816] placeholder:text-[#86868B] focus:border-[#0F8A64] focus:outline-none"
                  />
                </div>

                <nav
                  aria-label="Module categories"
                  className="mt-4 space-y-1 max-h-[340px] lg:max-h-none overflow-y-auto"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All Modules");
                      setPage(1);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-sans text-[13.5px] transition-colors cursor-pointer",
                      selectedCategory === "All Modules"
                        ? "bg-[#E2F5EC] font-bold text-[#0B4E3B]"
                        : "font-medium text-[#374151] hover:bg-[#F2F7F5]"
                    )}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Grid2x2 className="h-4 w-4 text-[#0F8A64]" />
                      <span>All Modules</span>
                    </span>
                    <span className="text-[12px] font-semibold">
                      {CORE_MODULES.length}
                    </span>
                  </button>

                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const active = selectedCategory === cat.name;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setPage(1);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-sans text-[13px] transition-colors cursor-pointer",
                          active
                            ? "bg-[#E2F5EC] font-bold text-[#0B4E3B]"
                            : "font-medium text-[#374151] hover:bg-[#F2F7F5]"
                        )}
                      >
                        <span className="inline-flex items-center gap-2.5 truncate pr-2">
                          <Icon className="h-4 w-4 shrink-0 text-[#0F8A64]" />
                          <span className="truncate">{cat.name}</span>
                        </span>
                        <span className="text-[12px] text-[#6B7280] font-semibold">
                          {categoryCounts[cat.name] ?? 0}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Right Module Cards Grid */}
              <div className="lg:col-span-9 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  {/* Header Bar */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-[#111816]">
                          {selectedCategory}
                        </h3>
                        <span className="rounded-full bg-[#E5F6EE] px-3 py-0.5 font-sans text-[12px] font-semibold text-[#0E5A42]">
                          {filteredModules.length} Modules
                        </span>
                      </div>
                      <p className="mt-1 font-sans text-[14px] text-[#4B5563]">
                        {activeCategoryMeta
                          ? activeCategoryMeta.desc
                          : "Browse all 42 connected core modules across SkoolMantra School OS."}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F8A64] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-white">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      42 Core Modules
                    </span>
                  </div>

                  {/* 3x2 Module Cards */}
                  {visibleModules.length === 0 ? (
                    <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-[#FAFDFB] p-10 text-center font-sans text-[14.5px] text-[#4B5563]">
                      No modules matched your search. Try another keyword.
                    </div>
                  ) : (
                    <div
                      key={`${selectedCategory}-${safePage}-${search}`}
                      className="modules-grid-fade mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    >
                      {visibleModules.map((mod) => {
                        const ModIcon = getModuleIcon(mod.title, mod.category);
                        return (
                          <div
                            key={mod.title}
                            className="group flex h-full flex-col rounded-[18px] border border-[#E5EAE8] bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:shadow-[0_12px_28px_rgba(0,42,32,0.08)]"
                          >
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F6EF] text-[#0F8A64] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0F8A64] group-hover:text-white">
                              <ModIcon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h4 className="mt-4 font-heading text-[17.5px] font-bold text-[#111816] transition-colors group-hover:text-[#0F8A64]">
                              {mod.title}
                            </h4>
                            <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-[#4B5563]">
                              {mod.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE8E3] bg-white text-[#111816] disabled:opacity-35 hover:bg-[#EBF7F1] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-2" role="tablist" aria-label="Module pages">
                      {Array.from({ length: totalPages }).map((_, i) => {
                        const isActive = safePage === i + 1;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setPage(i + 1)}
                            aria-label={`Page ${i + 1}`}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "h-2.5 rounded-full transition-all duration-200 cursor-pointer",
                              isActive
                                ? "w-7 bg-[#0F8A64]"
                                : "w-2.5 bg-[#D1D5DB] hover:bg-[#9CA3AF]"
                            )}
                          />
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      aria-label="Next page"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE8E3] bg-white text-[#111816] disabled:opacity-35 hover:bg-[#EBF7F1] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Additional Features — More Ways to Manage Your School. */}
      <section className="w-full bg-gradient-to-b from-[#F3FBF7] to-white border-t border-[#E3F1EA] py-16 lg:py-22">
        <div
          ref={additionalReveal.ref}
          className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Additional Features
            </span>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] text-[#111816]">
              More Ways to Manage{" "}
              <span className="text-[#0F8A64]">Your School.</span>
            </h2>
            <p className="mt-2.5 font-sans text-[16px] text-[#4B5563]">
              Powerful additional capabilities that extend your SkoolMantra
              experience.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Feature 1: CCTV Live View */}
            <div
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E5EAE8] bg-white shadow-[0_12px_36px_rgba(0,42,32,0.06)] transition-all duration-600 ease-out hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(0,42,32,0.1)] motion-reduce:transition-none",
                additionalReveal.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              )}
            >
              <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#EDF8F2]">
                <img
                  src="/images/module-cctv-live.jpg?v=1"
                  alt="CCTV Live View in SkoolMantra"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-start gap-3.5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F6EF] text-[#0F8A64]">
                  <Cctv className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-[19px] font-bold text-[#111816]">
                    CCTV Live View
                  </h3>
                  <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
                    View and monitor connected school CCTV cameras in real time.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2: Biometric 2-Way ADMS Sync */}
            <div
              style={{ transitionDelay: additionalReveal.inView ? "120ms" : "0ms" }}
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E5EAE8] bg-white shadow-[0_12px_36px_rgba(0,42,32,0.06)] transition-all duration-600 ease-out hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(0,42,32,0.1)] motion-reduce:transition-none",
                additionalReveal.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              )}
            >
              <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#EDF8F2]">
                <img
                  src="/images/module-biometric-sync.jpg?v=1"
                  alt="Biometric 2-Way ADMS Sync with SkoolMantra"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-start gap-3.5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F6EF] text-[#0F8A64]">
                  <Fingerprint className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-[19px] font-bold text-[#111816]">
                    Biometric 2-Way ADMS Sync
                  </h3>
                  <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
                    Connect biometric attendance devices with the ERP through
                    two-way ADMS synchronisation.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3: QR Code Attendance */}
            <div
              style={{ transitionDelay: additionalReveal.inView ? "240ms" : "0ms" }}
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E5EAE8] bg-white shadow-[0_12px_36px_rgba(0,42,32,0.06)] transition-all duration-600 ease-out hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(0,42,32,0.1)] motion-reduce:transition-none",
                additionalReveal.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              )}
            >
              <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#EDF8F2]">
                <img
                  src="/images/module-qr-attendance.jpg?v=1"
                  alt="QR Code Attendance in SkoolMantra"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-start gap-3.5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F6EF] text-[#0F8A64]">
                  <QrCode className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-[19px] font-bold text-[#111816]">
                    QR Code Attendance
                  </h3>
                  <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
                    Use QR codes for quick and hassle-free attendance marking
                    for students, staff and visitors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final Demo CTA + 2-Column FAQs */}
      <section className="w-full bg-white py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Demo CTA Banner — Balanced Proportions, Single Primary CTA & Prominent Device Mockup */}
          <div
            ref={ctaReveal.ref}
            className={cn(
              "relative overflow-hidden rounded-[28px] border border-[#DCECE4] bg-gradient-to-r from-[#EBF7F1] via-[#F5FBF8] to-[#D6F1E5] px-7 py-11 sm:px-11 sm:py-13 lg:px-14 lg:py-14 flex items-center transition-all duration-700 ease-out motion-reduce:transition-none",
              ctaReveal.inView
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            )}
          >
            <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42] shadow-2xs">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Free Early Access
                </span>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111816]">
                  Ready to Bring Your
                  <span className="block text-[#0F8A64]">School Together?</span>
                </h2>
                <p className="mt-3.5 max-w-[440px] font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
                  Be among the first schools to experience a smarter way to
                  manage their entire campus. School Owners: Get in touch to
                  join the Early Access programme.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <RequestEarlyAccessButton
                    style={{ color: "#FFFFFF" }}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0F9D6E] px-7 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_26px_rgba(15,157,110,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B7C57] hover:shadow-[0_14px_30px_rgba(15,157,110,0.34)] cursor-pointer"
                  >
                    <span>Request Early Access</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </RequestEarlyAccessButton>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 font-sans text-[12.5px] font-medium text-[#374151]">
                  {["Product Walkthrough", "Answer Your Questions", "No Obligation"].map(
                    (b) => (
                      <span key={b} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#0F8A64]" />
                        <span>{b}</span>
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Right Laptop + Overlapping Phone Preview — True 16:10 Laptop Height & Proportional Mobile */}
              <div className="lg:col-span-7">
                <div className="relative mx-auto w-full max-w-[620px] pb-8 sm:pr-16">
                  {/* Laptop Frame with Real 16:10 Screen Proportions */}
                  <div className="w-full rounded-t-[18px] border-[7px] border-[#181B1A] bg-[#181B1A] shadow-2xl">
                    <div className="flex min-h-[260px] sm:min-h-[310px] flex-col justify-between rounded-[10px] bg-[#FAFDFB] p-5 sm:p-6 text-left">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between border-b border-[#E5EAE8] pb-3">
                        <span className="inline-flex items-center gap-2 font-heading text-[13.5px] font-bold text-[#111816]">
                          <BrandMark className="h-4.5 w-4.5" />
                          SkoolMantra School OS
                        </span>
                        <span className="rounded-full bg-[#E5F6EE] px-3 py-1 font-sans text-[10.5px] font-semibold text-[#0E5A42]">
                          42 Modules
                        </span>
                      </div>

                      {/* Middle Module Grid */}
                      <div className="my-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        {[
                          { v: "Students", l: "Profiles & Records" },
                          { v: "Staff", l: "HR & Payroll" },
                          { v: "Exams", l: "Marks & Reports" },
                          { v: "Fees", l: "Online Collection" },
                        ].map((k) => (
                          <div
                            key={k.v}
                            className="flex flex-col justify-center rounded-xl border border-[#E5EAE8] bg-white px-3 py-4 shadow-2xs"
                          >
                            <p className="font-heading text-[13.5px] font-bold text-[#111816]">
                              {k.v}
                            </p>
                            <p className="mt-1 font-sans text-[10px] text-[#6B7280]">
                              {k.l}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Connected Status Bar */}
                      <div className="flex items-center justify-between rounded-xl border border-[#DCECE4] bg-[#F2FAF6] px-4 py-3.5">
                        <div>
                          <p className="font-heading text-[12.5px] font-bold text-[#111816]">
                            All Departments Connected
                          </p>
                          <p className="mt-0.5 font-sans text-[10.5px] text-[#4B5563]">
                            Admissions, Academics, Finance &amp; Campus in one system
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#0F8A64] px-3 py-1 font-sans text-[10.5px] font-bold text-white">
                          Live Sync
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="h-3.5 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-[#D1D5DB] to-[#9CA3AF] shadow-md" />

                  {/* Overlapping Mobile Device — Proportional Taller Frame */}
                  <div className="hidden sm:flex absolute right-0 bottom-0 w-[152px] min-h-[256px] rounded-[24px] border-[5px] border-[#181B1A] bg-white p-4 text-center shadow-2xl flex-col items-center justify-between">
                    <div className="h-1.5 w-10 rounded-full bg-[#E5E7EB]" />
                    <div className="flex flex-col items-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F6EF]">
                        <BrandMark className="h-7 w-7" />
                      </span>
                      <p className="mt-3 font-heading text-[13px] font-bold text-[#111816]">
                        SkoolMantra
                      </p>
                      <p className="mt-0.5 font-sans text-[10px] text-[#0F8A64] font-semibold">
                        Mobile Apps
                      </p>
                    </div>
                    <div className="w-full space-y-1.5">
                      <div className="rounded-lg bg-[#F2FAF6] px-2.5 py-1.5 font-sans text-[9.5px] font-semibold text-[#0E5A42]">
                        Attendance
                      </div>
                      <div className="rounded-lg bg-[#F2FAF6] px-2.5 py-1.5 font-sans text-[9.5px] font-semibold text-[#0E5A42]">
                        Fees &amp; Notices
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column FAQs with Smooth Accordion Transitions */}
          <div
            ref={faqReveal.ref}
            className={cn(
              "mt-16 lg:mt-20 transition-all duration-700 ease-out motion-reduce:transition-none",
              faqReveal.inView
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
          >
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                FAQs
              </span>
              <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111816]">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 font-sans text-[15px] text-[#4B5563]">
                Quick answers to common questions about SkoolMantra.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {MODULE_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-white shadow-2xs transition-colors duration-200",
                      isOpen
                        ? "border-[#0F8A64]/40 shadow-[0_8px_22px_rgba(0,42,32,0.06)]"
                        : "border-[#EAEAEA] hover:border-[#CBE6D8]"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8F6EF] text-[#0F8A64]">
                          <HelpCircle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-heading text-[15px] font-bold text-[#111816]">
                          {faq.q}
                        </span>
                      </span>
                      <Plus
                        className={cn(
                          "h-4 w-4 shrink-0 text-[#0F8A64] transition-transform duration-200",
                          isOpen && "rotate-45"
                        )}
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
                        <div className="px-5 pb-4 pl-[60px] font-sans text-[13.5px] leading-relaxed text-[#4B5563]">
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
    </div>
  );
}
