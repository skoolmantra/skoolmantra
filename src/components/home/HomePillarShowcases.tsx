"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

interface PillarSectionData {
  id: string;
  bg: "white" | "gray";
  headingDark: string;
  headingMuted: string;
  tabs: string[];
  defaultTitle: string;
  defaultBody: string;
  highlights: string[];
}

const PILLARS: PillarSectionData[] = [
  {
    id: "finance",
    bg: "white",
    headingDark: "Every rupee.",
    headingMuted: "Fully in control.",
    tabs: ["Student Fees", "Payroll", "Money Book", "School Store"],
    defaultTitle: "Fees that collect themselves.",
    defaultBody:
      "SkoolMantra sends fee reminders to parents on WhatsApp. Parents pay by UPI in one click. The receipt is sent on its own, and you can see every payment live. No long lines. No chasing parents.",
    highlights: ["UPI & cards", "WhatsApp receipts", "Auto late fees"],
  },
  {
    id: "people",
    bg: "gray",
    headingDark: "Everyone in your school.",
    headingMuted: "One place.",
    tabs: [
      "Employees",
      "Students",
      "Student Attendance",
      "Staff Attendance",
      "Visitors",
      "Grievances",
    ],
    defaultTitle: "Your whole staff, in one place.",
    defaultBody:
      "Every teacher and staff member — details, documents, leave and salary — in one profile. Approve leave from your phone. No staff files. No missing papers.",
    highlights: ["Documents", "Leave", "Salary"],
  },
  {
    id: "academics",
    bg: "white",
    headingDark: "Teaching,",
    headingMuted: "beautifully organised.",
    tabs: [
      "Academics",
      "Examinations",
      "Class Tests",
      "Homework",
      "Lesson Plans",
      "Study Material",
      "School Diary",
    ],
    defaultTitle: "Timetables that make themselves.",
    defaultBody:
      "Add your classes, subjects and teachers once. SkoolMantra builds the full timetable with no clashes, and fixes it when a teacher is absent. No charts on the wall. No last-minute changes.",
    highlights: ["Timetable", "Subjects", "Teachers"],
  },
  {
    id: "revision",
    bg: "gray",
    headingDark: "Revision,",
    headingMuted: "now a game.",
    tabs: ["Quizzes", "Mind Arena"],
    defaultTitle: "Quizzes children love to play.",
    defaultBody:
      "Make a quiz in two minutes. Students play it on the app, get their score at once, and see who came first. You see who needs help. No checking papers. No boring revision.",
    highlights: ["Instant score", "Leaderboard", "Who needs help"],
  },
  {
    id: "campus",
    bg: "white",
    headingDark: "Life beyond class.",
    headingMuted: "Handled.",
    tabs: [
      "Transport",
      "Hostel",
      "Library",
      "Houses",
      "Achievements",
      "Health & Fitness",
      "Events",
      "Sports",
    ],
    defaultTitle: "Every bus, every stop, live.",
    defaultBody:
      "Parents see the bus on the map and get a message when it is near. You know every child got on and got off safely. No waiting at the stop. No worried calls.",
    highlights: ["Live map", "Near alerts", "Safe drop"],
  },
  {
    id: "communication",
    bg: "gray",
    headingDark: "Every message.",
    headingMuted: "Delivered and read.",
    tabs: [
      "ID Cards",
      "Communications",
      "Briefings",
      "School Website",
      "Media Centre",
      "Letterhead",
    ],
    defaultTitle: "ID cards for all, in one day.",
    defaultBody:
      "Pick a design once. Photos and details come from student profiles, and cards are ready to print. No typing names. No mistakes.",
    highlights: ["Design", "Photos", "Print"],
  },
  {
    id: "security",
    bg: "white",
    headingDark: "Total control.",
    headingMuted: "Zero worry.",
    tabs: [
      "Users & Access",
      "Roles & Permissions",
      "Audit Logs",
      "AI Connect",
      "Tasks",
    ],
    defaultTitle: "The right access for every person.",
    defaultBody:
      "Add staff in a minute and choose which school, session and module each person can open. Logins are safe with OTP. No shared passwords. No worry.",
    highlights: ["Add users", "OTP login", "By school"],
  },
];

function PillarBlock({ pillar }: { pillar: PillarSectionData }) {
  const [activeTab, setActiveTab] = useState(pillar.tabs[0]);

  return (
    <section
      id={pillar.id}
      className={cn(
        "w-full py-16 sm:py-20 lg:py-24",
        pillar.bg === "gray"
          ? "bg-[#F5F5F7] border-y border-[#E5E5EA]"
          : "bg-white"
      )}
    >
      <Container size="2xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]">
            {pillar.headingDark}{" "}
            <span className="text-[#86868B]">{pillar.headingMuted}</span>
          </h2>
        </div>

        {/* Wrapping Pill Segmented Tabs (Prevents 375px clipping) */}
        <div
          role="tablist"
          aria-label={`${pillar.headingDark} modules`}
          className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {pillar.tabs.map((tab) => {
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "rounded-full px-4 py-2 font-sans text-[13.5px] font-medium transition-colors cursor-pointer",
                  selected
                    ? "bg-[#1D1D1F] text-white shadow-xs"
                    : "bg-white text-[#59595E] border border-[#E5E7EB] hover:text-[#1D1D1F]"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 2-Column Content & Visual Card */}
        <div className="mx-auto mt-10 max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
              {activeTab === pillar.tabs[0]
                ? pillar.defaultTitle
                : `${activeTab}, built into SkoolMantra.`}
            </h3>
            <p className="mt-4 font-sans text-[15.5px] leading-relaxed text-[#59595E]">
              {pillar.defaultBody}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {pillar.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 font-sans text-xs font-medium text-[#1D1D1F]"
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/modules"
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#3E897E] px-6 font-sans text-[14px] font-medium !text-white hover:bg-[#327268] transition-colors"
              >
                <span>See how it works</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-xs">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3E897E]">
              {activeTab} · SkoolMantra OS
            </p>
            <p className="mt-2 font-heading text-xl font-bold text-[#1D1D1F]">
              {activeTab === pillar.tabs[0] ? pillar.defaultTitle : activeTab}
            </p>
            <div className="mt-5 space-y-2.5">
              {pillar.highlights.map((h, i) => (
                <div
                  key={h}
                  className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-4 py-3 text-[13.5px] font-medium text-[#1D1D1F] border border-[#EFEFEF]"
                >
                  <span>{h}</span>
                  <span className="font-mono text-xs text-[#3E897E]">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomePillarShowcases() {
  return (
    <>
      {PILLARS.map((pillar) => (
        <PillarBlock key={pillar.id} pillar={pillar} />
      ))}
    </>
  );
}
