"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Award,
  BarChart3,
  BedDouble,
  Bell,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  IndianRupee,
  Layers,
  Library,
  Lock,
  Megaphone,
  MessageSquare,
  Monitor,
  Package,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ExploreFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
}

interface ExploreCategory {
  num: string;
  label: string;
  eyebrow: string;
  heading: string;
  description: string;
  tabIcon: React.ComponentType<{ className?: string }>;
  activeSidebar: string;
  screenTitle: string;
  screenSubtitle: string;
  metrics: { label: string; value: string; tone: string }[];
  rows: { label: string; meta: string; status: string }[];
  bars: { label: string; pct: number }[];
  features: ExploreFeature[];
}

const EXPLORE_CATEGORIES: ExploreCategory[] = [
  {
    num: "01",
    label: "Student Life",
    eyebrow: "01. STUDENT LIFE",
    heading: "Every student’s journey, organised.",
    description:
      "From admission to alumni, manage each student’s complete school life in one unified system.",
    tabIcon: GraduationCap,
    activeSidebar: "Students",
    screenTitle: "Student Profile",
    screenSubtitle: "Complete student information at one place.",
    metrics: [
      { label: "Attendance", value: "96%", tone: "text-[#0F8A56]" },
      { label: "Fees", value: "Paid", tone: "text-[#0F8A56]" },
      { label: "Progress", value: "92%", tone: "text-[#111816]" },
    ],
    rows: [
      { label: "Ananya Sharma", meta: "Class 8 - A · Admission No. SM10245", status: "Active" },
      { label: "Parent / Guardian", meta: "Verified primary & emergency contacts", status: "Linked" },
      { label: "Health & Documents", meta: "Medical notes, TC & birth certificate", status: "Complete" },
    ],
    bars: [
      { label: "UT1", pct: 68 },
      { label: "UT2", pct: 74 },
      { label: "Half Yearly", pct: 80 },
      { label: "UT3", pct: 86 },
      { label: "Annual", pct: 92 },
    ],
    features: [
      { icon: User, title: "Student Information", subtitle: "Complete student records" },
      { icon: UserPlus, title: "Admissions", subtitle: "From enquiry to enrolment" },
      { icon: HeartPulse, title: "Health Records", subtitle: "Medical & wellness details" },
      { icon: Users, title: "Parent & Guardian", subtitle: "Family & emergency contacts" },
      { icon: Award, title: "Alumni & Reunions", subtitle: "Stay connected for life" },
      { icon: FileText, title: "Documents & Records", subtitle: "TC, certificates & school files" },
    ],
  },
  {
    num: "02",
    label: "Campus & Facilities",
    eyebrow: "02. CAMPUS & FACILITIES",
    heading: "Every campus facility, effortlessly managed.",
    description:
      "Run transport routes, hostels, library catalogues, inventory and campus security from one place.",
    tabIcon: Bus,
    activeSidebar: "Dashboard",
    screenTitle: "Campus Operations",
    screenSubtitle: "Transport, hostel, library and store overview.",
    metrics: [
      { label: "Bus Routes", value: "18 Active", tone: "text-[#0F8A56]" },
      { label: "Hostel Rooms", value: "94% Full", tone: "text-[#111816]" },
      { label: "Library", value: "12,400+", tone: "text-[#0F8A56]" },
    ],
    rows: [
      { label: "Route 04 · East Campus", meta: "42 students assigned · On schedule", status: "Live" },
      { label: "Boys & Girls Hostel", meta: "Room allocation & warden attendance", status: "Synced" },
      { label: "Central Library", meta: "Barcode issue/return & cataloguing", status: "Active" },
    ],
    bars: [
      { label: "Transport", pct: 92 },
      { label: "Hostel", pct: 88 },
      { label: "Library", pct: 84 },
      { label: "Store", pct: 76 },
      { label: "Gate", pct: 96 },
    ],
    features: [
      { icon: Bus, title: "Transport", subtitle: "Routes, stops & vehicle logs" },
      { icon: BedDouble, title: "Hostel", subtitle: "Rooms, wardens & boarding" },
      { icon: Library, title: "Library", subtitle: "Books, issues & returns" },
      { icon: Package, title: "Inventory & Store", subtitle: "Stock & purchase tracking" },
      { icon: ShieldCheck, title: "Visitor Gate Pass", subtitle: "Secure campus entry logs" },
      { icon: Building2, title: "Campus Assets", subtitle: "Labs, halls & facilities" },
    ],
  },
  {
    num: "03",
    label: "Teaching & Learning",
    eyebrow: "03. TEACHING & LEARNING",
    heading: "Better tools for every classroom.",
    description:
      "Give teachers calm, fast tools for timetables, homework, lesson plans and digital study material.",
    tabIcon: Layers,
    activeSidebar: "Academics",
    screenTitle: "Classroom & Academics",
    screenSubtitle: "Timetables, lesson plans and homework tracking.",
    metrics: [
      { label: "Classes", value: "42", tone: "text-[#111816]" },
      { label: "Lesson Plans", value: "On Track", tone: "text-[#0F8A56]" },
      { label: "Homework", value: "Synced", tone: "text-[#0F8A56]" },
    ],
    rows: [
      { label: "Class 8-A · Mathematics", meta: "Linear Equations · Worksheet shared", status: "Published" },
      { label: "Daily Timetable", meta: "Clash-free periods & substitutions", status: "Updated" },
      { label: "Study Material Hub", meta: "Notes, PDFs & revision guides", status: "Available" },
    ],
    bars: [
      { label: "Sci", pct: 88 },
      { label: "Math", pct: 82 },
      { label: "Eng", pct: 91 },
      { label: "SST", pct: 79 },
      { label: "Comp", pct: 95 },
    ],
    features: [
      { icon: Calendar, title: "Timetable", subtitle: "Clash-free class schedules" },
      { icon: BookOpen, title: "Homework", subtitle: "Assign & track submissions" },
      { icon: Layers, title: "Lesson Plans", subtitle: "Structured chapter planning" },
      { icon: FileText, title: "Study Material", subtitle: "Share notes & resources" },
      { icon: Users, title: "Class Management", subtitle: "Sections & subject mapping" },
      { icon: CheckCircle2, title: "Syllabus Tracker", subtitle: "Term-wise completion view" },
    ],
  },
  {
    num: "04",
    label: "Exams & Progress",
    eyebrow: "04. EXAMS & PROGRESS",
    heading: "Clear assessments, zero spreadsheet chaos.",
    description:
      "Schedule exams, collect marks cleanly from teachers and generate board-aligned report cards in minutes.",
    tabIcon: ClipboardCheck,
    activeSidebar: "Exams",
    screenTitle: "Examinations & Report Cards",
    screenSubtitle: "Marks entry, grading scales and academic analytics.",
    metrics: [
      { label: "Marks Entry", value: "100%", tone: "text-[#0F8A56]" },
      { label: "Report Cards", value: "Ready", tone: "text-[#0F8A56]" },
      { label: "Avg Score", value: "84.6%", tone: "text-[#111816]" },
    ],
    rows: [
      { label: "Half-Yearly Exams", meta: "All wings · Marks verified by coordinators", status: "Locked" },
      { label: "Bulk PDF Report Cards", meta: "Board-aligned grading & remarks", status: "Generated" },
      { label: "Subject Analytics", meta: "Highlight students needing extra support", status: "Live" },
    ],
    bars: [
      { label: "Class 6", pct: 81 },
      { label: "Class 7", pct: 84 },
      { label: "Class 8", pct: 88 },
      { label: "Class 9", pct: 82 },
      { label: "Class 10", pct: 91 },
    ],
    features: [
      { icon: Calendar, title: "Exam Schedules", subtitle: "Date sheets & seating plans" },
      { icon: ClipboardCheck, title: "Marks & Grading", subtitle: "Fast teacher marks entry" },
      { icon: Award, title: "Report Cards", subtitle: "Printable & digital formats" },
      { icon: BarChart3, title: "Progress Analytics", subtitle: "Term-over-term trends" },
      { icon: FileText, title: "Admit Cards", subtitle: "Bulk exam hall tickets" },
      { icon: CheckCircle2, title: "Co-Scholastic", subtitle: "Grades & teacher remarks" },
    ],
  },
  {
    num: "05",
    label: "Teachers & Staff",
    eyebrow: "05. TEACHERS & STAFF",
    heading: "Empower every educator and staff member.",
    description:
      "Manage staff directories, daily attendance, leave approvals and monthly payroll without manual spreadsheets.",
    tabIcon: Users,
    activeSidebar: "Attendance",
    screenTitle: "Staff & HR Management",
    screenSubtitle: "Employee records, attendance, leaves and payroll.",
    metrics: [
      { label: "Staff Present", value: "97%", tone: "text-[#0F8A56]" },
      { label: "Leave Requests", value: "3 Pending", tone: "text-[#111816]" },
      { label: "Payroll", value: "Processed", tone: "text-[#0F8A56]" },
    ],
    rows: [
      { label: "Faculty & Admin Directory", meta: "Qualifications, roles & documents", status: "Verified" },
      { label: "Staff Attendance Sync", meta: "App, QR & biometric attendance logs", status: "Live" },
      { label: "Monthly Payslips", meta: "Automated salary sheets & deductions", status: "Ready" },
    ],
    bars: [
      { label: "Mon", pct: 96 },
      { label: "Tue", pct: 98 },
      { label: "Wed", pct: 95 },
      { label: "Thu", pct: 97 },
      { label: "Fri", pct: 96 },
    ],
    features: [
      { icon: Users, title: "Staff Directory", subtitle: "Complete employee profiles" },
      { icon: CalendarCheck, title: "Staff Attendance", subtitle: "Daily check-in tracking" },
      { icon: FileText, title: "Leave Management", subtitle: "Balances & approvals" },
      { icon: IndianRupee, title: "Payroll & Payslips", subtitle: "Monthly salary processing" },
      { icon: CreditCard, title: "Staff ID Cards", subtitle: "Bulk printable ID cards" },
      { icon: ShieldCheck, title: "Role Permissions", subtitle: "Department-level access" },
    ],
  },
  {
    num: "06",
    label: "Money & Finance",
    eyebrow: "06. MONEY & FINANCE",
    heading: "Transparent fees, receipts and accounts.",
    description:
      "Configure fee heads, track collections, apply concessions and issue instant digital receipts with zero reconciliation stress.",
    tabIcon: IndianRupee,
    activeSidebar: "Fees & Finance",
    screenTitle: "Fees & Finance Ledger",
    screenSubtitle: "Collections, dues, concessions and digital receipts.",
    metrics: [
      { label: "Collected", value: "92%", tone: "text-[#0F8A56]" },
      { label: "Receipts", value: "Instant", tone: "text-[#0F8A56]" },
      { label: "Concessions", value: "Audited", tone: "text-[#111816]" },
    ],
    rows: [
      { label: "Term 2 Tuition & Transport", meta: "Automated student-wise fee ledgers", status: "Active" },
      { label: "Digital Receipts", meta: "Numbered PDF receipts on every payment", status: "Enabled" },
      { label: "Dues & Reminders", meta: "Clear class-wise pending fee summary", status: "Updated" },
    ],
    bars: [
      { label: "Apr", pct: 62 },
      { label: "May", pct: 74 },
      { label: "Jun", pct: 80 },
      { label: "Jul", pct: 88 },
      { label: "Aug", pct: 92 },
    ],
    features: [
      { icon: IndianRupee, title: "Fee Structures", subtitle: "Flexible heads & schedules" },
      { icon: CreditCard, title: "Online Collection", subtitle: "Instant digital receipts" },
      { icon: Award, title: "Concessions", subtitle: "Sibling & merit waivers" },
      { icon: Bell, title: "Fee Reminders", subtitle: "Timely parent alerts" },
      { icon: BarChart3, title: "Finance Reports", subtitle: "Daily collection summaries" },
      { icon: FileText, title: "Expense Tracking", subtitle: "Vouchers & school accounts" },
    ],
  },
  {
    num: "07",
    label: "Communication & Engagement",
    eyebrow: "07. COMMUNICATION & ENGAGEMENT",
    heading: "Keep parents and teachers always in sync.",
    description:
      "Send targeted circulars, attendance alerts, PTM schedules and campus announcements without noisy chat groups.",
    tabIcon: MessageSquare,
    activeSidebar: "Communication",
    screenTitle: "School Communication Hub",
    screenSubtitle: "Circulars, notices, alerts and parent engagement.",
    metrics: [
      { label: "Delivery", value: "Instant", tone: "text-[#0F8A56]" },
      { label: "Circulars", value: "Targeted", tone: "text-[#111816]" },
      { label: "PTM Slots", value: "Booked", tone: "text-[#0F8A56]" },
    ],
    rows: [
      { label: "Annual Day Circular", meta: "Sent to Primary & Middle Wing parents", status: "Delivered" },
      { label: "Morning Absentee Alert", meta: "Automated notification to guardians", status: "Active" },
      { label: "PTM Scheduling", meta: "Parent slot booking & reminders", status: "Open" },
    ],
    bars: [
      { label: "Notices", pct: 94 },
      { label: "Alerts", pct: 98 },
      { label: "PTM", pct: 86 },
      { label: "Events", pct: 90 },
      { label: "Diary", pct: 92 },
    ],
    features: [
      { icon: Megaphone, title: "Circulars & Notices", subtitle: "Class or school-wide updates" },
      { icon: Bell, title: "Instant Alerts", subtitle: "Attendance & fee notifications" },
      { icon: Calendar, title: "PTM Scheduler", subtitle: "Smooth parent-teacher meets" },
      { icon: MessageSquare, title: "Direct Messaging", subtitle: "Structured school updates" },
      { icon: BookOpen, title: "Digital Diary", subtitle: "Daily classroom updates" },
      { icon: Users, title: "Event Calendar", subtitle: "School-wide activity feed" },
    ],
  },
  {
    num: "08",
    label: "Apps for Everyone",
    eyebrow: "08. APPS FOR EVERYONE",
    heading: "One mobile app for every role.",
    description:
      "Role-based mobile experience designed for students, parents, teachers, administrators and bus drivers.",
    tabIcon: Smartphone,
    activeSidebar: "Dashboard",
    screenTitle: "SkoolMantra Mobile Ecosystem",
    screenSubtitle: "Students, parents, teachers, admins & drivers.",
    metrics: [
      { label: "Roles", value: "5 Built-in", tone: "text-[#0F8A56]" },
      { label: "Platforms", value: "iOS & Android", tone: "text-[#111816]" },
      { label: "Sync", value: "Real-Time", tone: "text-[#0F8A56]" },
    ],
    rows: [
      { label: "Parent & Student View", meta: "Attendance, homework, fees & results", status: "Unified" },
      { label: "Teacher On-the-Go", meta: "Mark roll call & assign homework fast", status: "Ready" },
      { label: "Admin & Driver Access", meta: "Executive KPIs & bus trip updates", status: "Role-Based" },
    ],
    bars: [
      { label: "Student", pct: 92 },
      { label: "Parent", pct: 95 },
      { label: "Teacher", pct: 90 },
      { label: "Admin", pct: 88 },
      { label: "Driver", pct: 85 },
    ],
    features: [
      { icon: GraduationCap, title: "Student Access", subtitle: "Timetable, homework & results" },
      { icon: Users, title: "Parent Access", subtitle: "Fees, alerts & PTM booking" },
      { icon: BookOpen, title: "Teacher Access", subtitle: "Roll call & marks entry" },
      { icon: Building2, title: "Admin Access", subtitle: "Campus-wide live metrics" },
      { icon: Bus, title: "Driver Access", subtitle: "Routes & trip status" },
      { icon: Smartphone, title: "Coming Soon", subtitle: "Android & iOS mobile app" },
    ],
  },
  {
    num: "09",
    label: "School Identity & Presence",
    eyebrow: "09. SCHOOL IDENTITY & PRESENCE",
    heading: "Present your institution with pride.",
    description:
      "Generate branded Transfer Certificates, Bonafides, ID cards and official school documents in seconds.",
    tabIcon: Monitor,
    activeSidebar: "Reports",
    screenTitle: "Certificates & School Branding",
    screenSubtitle: "Branded ID cards, TCs, bonafides and official letters.",
    metrics: [
      { label: "ID Cards", value: "Bulk Print", tone: "text-[#0F8A56]" },
      { label: "Certificates", value: "1-Click", tone: "text-[#0F8A56]" },
      { label: "Branding", value: "Custom", tone: "text-[#111816]" },
    ],
    rows: [
      { label: "Transfer & Bonafide Certificates", meta: "Auto-filled from verified student records", status: "Ready" },
      { label: "Student & Staff ID Cards", meta: "Custom layouts with QR & photo", status: "Printable" },
      { label: "Official Letterhead", meta: "Consistent institutional branding", status: "Configured" },
    ],
    bars: [
      { label: "ID Cards", pct: 96 },
      { label: "TCs", pct: 90 },
      { label: "Bonafide", pct: 94 },
      { label: "Receipts", pct: 98 },
      { label: "Letters", pct: 88 },
    ],
    features: [
      { icon: CreditCard, title: "ID Card Designer", subtitle: "Student & staff ID cards" },
      { icon: Award, title: "Certificates", subtitle: "TC, bonafide & character" },
      { icon: FileText, title: "Letterhead", subtitle: "Official school documents" },
      { icon: Globe, title: "Admissions Forms", subtitle: "Digital enquiry capture" },
      { icon: Monitor, title: "Branded Portals", subtitle: "Your school’s identity" },
      { icon: CheckCircle2, title: "Verified Records", subtitle: "Zero manual re-typing" },
    ],
  },
  {
    num: "10",
    label: "Complete School Control",
    eyebrow: "10. COMPLETE SCHOOL CONTROL",
    heading: "Full visibility and governance in one place.",
    description:
      "Granular role permissions, multi-campus oversight, audit logs and executive reports built for principals and trustees.",
    tabIcon: Target,
    activeSidebar: "Reports",
    screenTitle: "Governance & Control Center",
    screenSubtitle: "Permissions, multi-campus oversight and audit logs.",
    metrics: [
      { label: "Access Control", value: "Role-Based", tone: "text-[#0F8A56]" },
      { label: "Audit Trail", value: "Enabled", tone: "text-[#0F8A56]" },
      { label: "Reports", value: "Excel / PDF", tone: "text-[#111816]" },
    ],
    rows: [
      { label: "Granular Role Permissions", meta: "Scoped by wing, department & session", status: "Enforced" },
      { label: "Activity Audit Logs", meta: "Every fee & record change tracked", status: "Active" },
      { label: "Executive Exports", meta: "One-click management summaries", status: "Ready" },
    ],
    bars: [
      { label: "Security", pct: 98 },
      { label: "Audit", pct: 96 },
      { label: "Roles", pct: 94 },
      { label: "Exports", pct: 92 },
      { label: "Uptime", pct: 99 },
    ],
    features: [
      { icon: Lock, title: "Role-Based Access", subtitle: "Scoped staff permissions" },
      { icon: ShieldCheck, title: "Activity Audit Trail", subtitle: "Complete change history" },
      { icon: Building2, title: "Multi-Campus Ready", subtitle: "Unified trust oversight" },
      { icon: BarChart3, title: "Executive Reports", subtitle: "Excel & PDF exports" },
      { icon: Settings, title: "Session Controls", subtitle: "Smooth academic rollovers" },
      { icon: UserPlus, title: "Approval Workflows", subtitle: "Human-verified actions" },
    ],
  },
];

const SIDEBAR_ITEMS = [
  "Dashboard",
  "Students",
  "Academics",
  "Attendance",
  "Exams",
  "Fees & Finance",
  "Communication",
  "Reports",
];

export function HomeExploreShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageVisible, setStageVisible] = useState(true);
  const current = EXPLORE_CATEGORIES[activeIndex];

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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const selectCategory = (idx: number) => {
    if (idx === activeIndex) return;
    setStageVisible(false);
    setActiveIndex(idx);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setStageVisible(true));
    });
  };

  useEffect(() => {
    const handler = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === "number" && idx >= 0 && idx < EXPLORE_CATEGORIES.length) {
        selectCategory(idx);
      }
    };
    window.addEventListener("skoolmantra:select-explore-category", handler);
    return () =>
      window.removeEventListener("skoolmantra:select-explore-category", handler);
  }, [activeIndex]);

  const showContent = inView && stageVisible;

  return (
    <section
      ref={sectionRef}
      id="explore-school-os"
      aria-label="Explore SkoolMantra — Everything Your School Does"
      className="w-full bg-white border-t border-[#EAEAEA] py-12 sm:py-14 lg:py-16 overflow-x-clip scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-[3.5%]">
        {/* Centered Header */}
        <div
          className={cn(
            "mx-auto max-w-[760px] text-center transition-all duration-700 ease-out motion-reduce:transition-none",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          )}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7EE] px-3.5 py-1 font-sans text-[12px] font-bold text-[#0E5A42]">
            <Sparkles
              className="h-3.5 w-3.5 text-[#0F9D58]"
              aria-hidden="true"
            />
            <span>Explore SkoolMantra</span>
          </span>

          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#111816]">
            <span className="block">Everything Your School Does.</span>
            <span className="relative inline-block text-[#0F8A56]">
              One Connected Experience.
              <svg
                viewBox="0 0 280 12"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1 right-0 w-[46%] h-2.5"
              >
                <path
                  d="M4 9C80 3 180 3 276 9"
                  stroke="#34D399"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[640px] font-sans text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4B5563]">
            From student life and classrooms to campus operations, finances and
            administration — experience a smarter way to run your entire school.
          </p>
        </div>

        {/* 10 Interactive Category Tabs — Single Row on Desktop, Scrollable on Mobile/Tablet */}
        <div
          role="tablist"
          aria-label="SkoolMantra categories"
          className="mt-7 flex gap-2 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-10 lg:gap-1.5 lg:overflow-visible lg:pb-0"
        >
          {EXPLORE_CATEGORIES.map((cat, idx) => {
            const TabIcon = cat.tabIcon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={cat.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectCategory(idx)}
                className={cn(
                  "shrink-0 lg:shrink lg:min-w-0 flex items-center gap-1.5 rounded-xl px-3 py-2 lg:px-2 lg:py-2 text-left font-sans text-[11.5px] lg:text-[11px] font-semibold leading-[1.2] transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-[#0B5A3C] text-white shadow-[0_8px_18px_rgba(11,90,60,0.22)]"
                    : "border border-[#EAEAEA] bg-white text-[#111816] hover:border-[#0F8A56]/40 hover:bg-[#F5FBF8]"
                )}
              >
                <TabIcon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    isActive ? "text-[#6EE7B7]" : "text-[#0F8A56]"
                  )}
                  aria-hidden="true"
                />
                <span className="min-w-0 whitespace-normal break-words">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive 2-Column Stage */}
        <div
          key={current.num}
          className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left: Dynamic Product Screen Mockup */}
          <div
            className={cn(
              "lg:col-span-6 transition-all duration-600 ease-out motion-reduce:transition-none",
              showContent ? "scale-100 opacity-100" : "scale-[0.96] opacity-0"
            )}
          >
            <div className="relative mx-auto max-w-[600px] pt-3">
              {/* Soft Mint Backdrop Blob */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[#E3F6EC]/75 -rotate-1"
              />
              {/* 3 Playful Emerald Spark Dashes Top-Left */}
              <svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-2 z-20 h-8 w-8 text-[#0B5A3C]"
              >
                <path
                  d="M16 4L20 14M6 12L14 17M4 23L13 24"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>

              {/* Dark-Framed Product Screen */}
              <div className="relative z-10 overflow-hidden rounded-[20px] border-[6px] border-[#0E3328] bg-white shadow-[0_20px_48px_rgba(0,42,32,0.13)]">
                <div className="grid grid-cols-12 min-h-[310px] sm:min-h-[335px]">
                  {/* Dark Forest Green Sidebar */}
                  <aside className="col-span-4 sm:col-span-3 bg-[#093D2D] p-3 text-white flex flex-col">
                    <div className="flex items-center gap-1.5 pb-3 border-b border-white/10">
                      <GraduationCap className="h-4 w-4 text-[#6EE7B7]" />
                      <span className="font-heading text-[12px] font-bold truncate">
                        SkoolMantra
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-1">
                      {SIDEBAR_ITEMS.map((item) => (
                        <div
                          key={item}
                          className={cn(
                            "rounded-lg px-2.5 py-1.5 font-sans text-[10px] truncate",
                            item === current.activeSidebar
                              ? "bg-white font-bold text-[#093D2D]"
                              : "text-[#B6D4C9]"
                          )}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </aside>

                  {/* Dynamic Category Screen Body */}
                  <div className="col-span-8 sm:col-span-9 bg-[#FAFDFB] p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-heading text-[16px] font-bold text-[#111816]">
                            {current.screenTitle}
                          </p>
                          <p className="font-sans text-[10.5px] text-[#526066]">
                            {current.screenSubtitle}
                          </p>
                        </div>
                        <span className="hidden sm:inline-block rounded-full border border-[#DCECE4] bg-white px-2.5 py-0.5 font-sans text-[9.5px] font-medium text-[#374151]">
                          Session 2026–27
                        </span>
                      </div>

                      {/* 3 Top Metrics */}
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {current.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-[#E5EAE8] bg-white p-2.5"
                          >
                            <p className="font-sans text-[9.5px] text-[#6B7280]">
                              {m.label}
                            </p>
                            <p
                              className={`mt-0.5 font-heading text-[14px] font-bold ${m.tone}`}
                            >
                              {m.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Dynamic Rows + Bar Chart */}
                      <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-7 space-y-1.5">
                          {current.rows.map((r) => (
                            <div
                              key={r.label}
                              className="flex items-center justify-between gap-2 rounded-xl border border-[#EAEAEA] bg-white px-3 py-2"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-heading text-[11px] font-bold text-[#111816]">
                                  {r.label}
                                </p>
                                <p className="truncate font-sans text-[9px] text-[#6B7280]">
                                  {r.meta}
                                </p>
                              </div>
                              <span className="shrink-0 rounded-full bg-[#E6F7EE] px-2 py-0.5 font-sans text-[8.5px] font-semibold text-[#0E5A42]">
                                {r.status}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="sm:col-span-5 rounded-xl border border-[#EAEAEA] bg-white p-3 flex flex-col justify-between">
                          <p className="font-heading text-[10.5px] font-bold text-[#111816]">
                            Overview
                          </p>
                          <div className="mt-2 flex h-[76px] items-end justify-between gap-1.5">
                            {current.bars.map((b) => (
                              <div
                                key={b.label}
                                className="flex flex-1 flex-col items-center justify-end h-full gap-1"
                              >
                                <div
                                  style={{ height: `${b.pct}%` }}
                                  className="w-full rounded-t-md bg-gradient-to-t from-[#0B5A3C] to-[#34D399]"
                                />
                                <span className="font-sans text-[7.5px] text-[#6B7280] truncate max-w-full">
                                  {b.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Category Details + 6 Feature Cards */}
          <div className="lg:col-span-6">
            <p className="font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F8A56]">
              {current.eyebrow}
            </p>
            <h3 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#111816]">
              {current.heading}
            </h3>
            <p className="mt-2.5 max-w-[540px] font-sans text-[14.5px] sm:text-[15px] leading-relaxed text-[#4B5563]">
              {current.description}
            </p>

            {/* 3x2 Feature Cards */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {current.features.map((feat, fIdx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    style={{
                      transitionDelay: showContent ? `${80 + fIdx * 45}ms` : "0ms",
                    }}
                    className={cn(
                      "flex items-start gap-2.5 rounded-2xl border border-[#EAEAEA] bg-white p-3 shadow-2xs transition-all duration-400 ease-out hover:-translate-y-0.5 hover:border-[#0F8A56]/35 hover:shadow-[0_8px_20px_rgba(15,138,86,0.08)] motion-reduce:transition-none",
                      showContent
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2.5 opacity-0"
                    )}
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F8A56]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-heading text-[13px] font-bold leading-snug text-[#111816]">
                        {feat.title}
                      </p>
                      <p className="mt-0.5 font-sans text-[11px] leading-snug text-[#526066]">
                        {feat.subtitle}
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
  );
}
