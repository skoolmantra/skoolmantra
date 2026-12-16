"use client";

import React, { useState } from "react";
import {
  Bell,
  BookOpen,
  Bus,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  FileText,
  GraduationCap,
  IndianRupee,
  Megaphone,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AppId = "parent" | "teacher" | "student" | "admin";

interface AppFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

interface AppShowcaseItem {
  id: AppId;
  tabLabel: string;
  tabIcon: React.ComponentType<{ className?: string }>;
  audience: string;
  title: string;
  description: string;
  features: AppFeature[];
  phoneHeaderBg: string;
  phoneGreeting: string;
  phoneSubline: string;
  phoneSummary: { label: string; value: string }[];
  phoneItems: { title: string; meta: string; badge: string }[];
}

const MOBILE_APPS: AppShowcaseItem[] = [
  {
    id: "parent",
    tabLabel: "Parent App",
    tabIcon: Users,
    audience: "For Parents & Guardians",
    title: "Parent App",
    description:
      "Stay connected to your child’s school day with real-time updates, fee receipts and transport visibility.",
    features: [
      {
        icon: Bell,
        title: "Daily Attendance Alerts",
        desc: "Instant notifications when your child is marked present or absent.",
      },
      {
        icon: CreditCard,
        title: "Fee Payments & Receipts",
        desc: "View pending dues, pay fees online and download instant receipts.",
      },
      {
        icon: Megaphone,
        title: "School Notices & Circulars",
        desc: "Never miss announcements, holiday lists or school events.",
      },
      {
        icon: Bus,
        title: "Live Bus Tracking",
        desc: "Follow school bus routes and pickup or drop updates.",
      },
    ],
    phoneHeaderBg: "from-[#0B6A42] to-[#0F9D58]",
    phoneGreeting: "Parent Portal",
    phoneSubline: "Ananya Sharma · Class 8-A",
    phoneSummary: [
      { label: "Today", value: "Present" },
      { label: "Fees", value: "Paid" },
    ],
    phoneItems: [
      {
        title: "Attendance Marked",
        meta: "Checked in at 8:05 AM",
        badge: "Present",
      },
      {
        title: "Term 2 Fee Receipt",
        meta: "Receipt #SM-2041 available",
        badge: "Paid",
      },
      {
        title: "PTM Schedule Notice",
        meta: "Saturday · 9:30 AM – 1:00 PM",
        badge: "Notice",
      },
      {
        title: "Bus Route 04",
        meta: "Approaching Stop 3 · On time",
        badge: "Live",
      },
    ],
  },
  {
    id: "teacher",
    tabLabel: "Teacher App",
    tabIcon: GraduationCap,
    audience: "For Teachers & Faculty",
    title: "Teacher App",
    description:
      "Handle daily classroom workflows from your phone — from attendance and homework to exam marks.",
    features: [
      {
        icon: CalendarCheck,
        title: "Quick Class Attendance",
        desc: "Mark daily student attendance for your classes in seconds.",
      },
      {
        icon: FileText,
        title: "Homework & Assignments",
        desc: "Share daily homework, notes and worksheets with students.",
      },
      {
        icon: ClipboardCheck,
        title: "Marks & Exam Entry",
        desc: "Enter test scores and review class-wise progress on the go.",
      },
      {
        icon: Calendar,
        title: "Timetable & Leave Requests",
        desc: "Check your daily periods and apply for leave digitally.",
      },
    ],
    phoneHeaderBg: "from-[#0E5A42] to-[#13805B]",
    phoneGreeting: "Teacher Workspace",
    phoneSubline: "Priya Verma · Mathematics",
    phoneSummary: [
      { label: "Classes", value: "5 Today" },
      { label: "Attendance", value: "Marked" },
    ],
    phoneItems: [
      {
        title: "Class 8-A Attendance",
        meta: "Submitted for morning session",
        badge: "Done",
      },
      {
        title: "Algebra Worksheet",
        meta: "Assigned to Class 8-A & 8-B",
        badge: "Shared",
      },
      {
        title: "Unit Test 2 Marks",
        meta: "Class 9-A score entry open",
        badge: "Pending",
      },
      {
        title: "Next Period · 10:30 AM",
        meta: "Class 9-B · Room 204",
        badge: "Schedule",
      },
    ],
  },
  {
    id: "student",
    tabLabel: "Student App",
    tabIcon: BookOpen,
    audience: "For Students",
    title: "Student App",
    description:
      "Everything students need to stay organised with lessons, homework, timetables and exam results.",
    features: [
      {
        icon: BookOpen,
        title: "Study Material & Notes",
        desc: "Access subject-wise lessons, PDFs and revision resources.",
      },
      {
        icon: CheckCircle2,
        title: "Homework & Submissions",
        desc: "Track daily assignments and upcoming submission dates.",
      },
      {
        icon: FileText,
        title: "Exam Results & Report Cards",
        desc: "View test marks, grades and term report cards clearly.",
      },
      {
        icon: Calendar,
        title: "Class Timetable & Diary",
        desc: "Check daily class schedules, exams and school calendar.",
      },
    ],
    phoneHeaderBg: "from-[#0B5A3C] to-[#0F8A56]",
    phoneGreeting: "Student Space",
    phoneSubline: "Class 8-A · Academic Session",
    phoneSummary: [
      { label: "Homework", value: "2 Active" },
      { label: "Term Grade", value: "A+" },
    ],
    phoneItems: [
      {
        title: "Science Chapter 6 Notes",
        meta: "Uploaded by Dr. R. Nair",
        badge: "PDF",
      },
      {
        title: "Maths Homework",
        meta: "Exercise 4.2 · Due tomorrow",
        badge: "Due",
      },
      {
        title: "Half-Yearly Report Card",
        meta: "Published · All subjects",
        badge: "View",
      },
      {
        title: "Tomorrow’s Timetable",
        meta: "6 periods · Lab at 11:15 AM",
        badge: "Ready",
      },
    ],
  },
  {
    id: "admin",
    tabLabel: "Admin App",
    tabIcon: ShieldCheck,
    audience: "For Principals & School Admins",
    title: "Admin App",
    description:
      "Keep a clear pulse on school operations, collections, approvals and communication from anywhere.",
    features: [
      {
        icon: UserCheck,
        title: "School-Wide Overview",
        desc: "Monitor daily student and staff attendance at a glance.",
      },
      {
        icon: IndianRupee,
        title: "Fee Collection Summary",
        desc: "Track daily collections, pending dues and campus summaries.",
      },
      {
        icon: ClipboardCheck,
        title: "Approvals & Leave Management",
        desc: "Review and approve staff leave and school requests quickly.",
      },
      {
        icon: Megaphone,
        title: "Instant Broadcasts",
        desc: "Send important notices to parents, teachers or all staff.",
      },
    ],
    phoneHeaderBg: "from-[#073B2B] to-[#0E6B48]",
    phoneGreeting: "Principal Dashboard",
    phoneSubline: "All Departments · Live Sync",
    phoneSummary: [
      { label: "Attendance", value: "Synced" },
      { label: "Approvals", value: "3 Open" },
    ],
    phoneItems: [
      {
        title: "Daily Attendance Report",
        meta: "Students & faculty updated",
        badge: "Live",
      },
      {
        title: "Fee Collection Summary",
        meta: "Online & counter receipts",
        badge: "Updated",
      },
      {
        title: "Staff Leave Requests",
        meta: "3 requests awaiting review",
        badge: "Review",
      },
      {
        title: "Broadcast Notice",
        meta: "Parents, teachers & staff",
        badge: "Send",
      },
    ],
  },
];

export function HomeMobileAppsShowcase() {
  const [activeId, setActiveId] = useState<AppId>("parent");
  const current =
    MOBILE_APPS.find((app) => app.id === activeId) ?? MOBILE_APPS[0];

  return (
    <section
      aria-label="Your School. Connected Everywhere."
      className="relative w-full overflow-x-clip border-t border-[#EAEAEA] bg-gradient-to-b from-white via-[#F9FDFA] to-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-[5%]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-bold text-[#0E5A42]">
            <Smartphone
              className="h-3.5 w-3.5 text-[#0F8A56]"
              aria-hidden="true"
            />
            <span>SkoolMantra Mobile Apps</span>
          </span>

          <h2 className="mt-3.5 font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#111816]">
            Your School.{" "}
            <span className="text-[#0F8A56]">Connected Everywhere.</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-[580px] font-sans text-[15px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
            One school platform, four dedicated mobile experiences for everyone.
          </p>
        </div>

        {/* Four Interactive App Selector Tabs */}
        <div
          role="tablist"
          aria-label="SkoolMantra mobile apps"
          className="mt-8 flex items-center justify-start gap-2.5 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center"
        >
          {MOBILE_APPS.map((app) => {
            const TabIcon = app.tabIcon;
            const isActive = app.id === activeId;
            return (
              <button
                key={app.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(app.id)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-[13.5px] font-semibold transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-[#0B5A3C] text-white shadow-[0_8px_20px_rgba(11,90,60,0.22)]"
                    : "border border-[#E2ECE6] bg-white text-[#111816] hover:border-[#0F8A56]/45 hover:bg-[#F4FBF7]"
                )}
              >
                <TabIcon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isActive ? "text-[#6EE7B7]" : "text-[#0F8A56]"
                  )}
                  aria-hidden="true"
                />
                <span>{app.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Unified Two-Column Showcase */}
        <div
          key={current.id}
          className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* LEFT: Prominent Realistic Smartphone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              {/* Subtle Mint Glow Behind Phone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[#D9F5E6]/75 blur-3xl"
              />

              {/* Smartphone Device Frame */}
              <div className="relative z-10 w-[285px] sm:w-[305px] rounded-[40px] border-[8px] border-[#141A18] bg-[#141A18] shadow-[0_26px_64px_rgba(0,42,32,0.2)]">
                {/* Screen */}
                <div className="overflow-hidden rounded-[32px] bg-[#F7FAF8]">
                  {/* Top App Bar with Notch */}
                  <div
                    className={cn(
                      "bg-gradient-to-br px-5 pt-3 pb-5 text-white",
                      current.phoneHeaderBg
                    )}
                  >
                    {/* Notch Pill */}
                    <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-black/35" />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-heading text-[16px] font-bold leading-tight">
                          {current.phoneGreeting}
                        </p>
                        <p className="mt-0.5 font-sans text-[11px] text-white/80">
                          {current.phoneSubline}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                        <Bell className="h-4 w-4 text-white" aria-hidden="true" />
                      </span>
                    </div>

                    {/* 2 Quick Summary Chips */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {current.phoneSummary.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl bg-white/15 px-3 py-2 backdrop-blur-xs"
                        >
                          <p className="font-sans text-[10px] text-white/75">
                            {item.label}
                          </p>
                          <p className="mt-0.5 font-heading text-[14px] font-bold text-white">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* App Feed Items */}
                  <div className="space-y-2.5 p-4">
                    {current.phoneItems.map((row) => (
                      <div
                        key={row.title}
                        className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#E6EFEA] bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,42,32,0.03)]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-heading text-[12.5px] font-bold text-[#111816]">
                            {row.title}
                          </p>
                          <p className="truncate font-sans text-[10.5px] text-[#526066]">
                            {row.meta}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#E6F7EE] px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#0E5A42]">
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Home Indicator */}
                  <div className="pb-2.5 pt-1">
                    <div className="mx-auto h-1 w-24 rounded-full bg-[#CBD5D1]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Selected App Details & 4 Key Features */}
          <div className="lg:col-span-7">
            <p className="font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F8A56]">
              {current.audience}
            </p>
            <h3 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#111816]">
              {current.title}
            </h3>
            <p className="mt-3 max-w-[560px] font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#4B5563]">
              {current.description}
            </p>

            {/* 4 Distinct Features in a Clean 2x2 Grid */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {current.features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#E5EFEA] bg-white p-4 shadow-[0_4px_16px_rgba(0,42,32,0.03)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#0F8A56]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-[15px] font-bold leading-snug text-[#111816]">
                        {feat.title}
                      </p>
                      <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#526066]">
                        {feat.desc}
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
