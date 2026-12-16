"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  FileCheck,
  FlaskConical,
  MessagesSquare,
  Presentation,
  RotateCcw,
  ShieldCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { CAMPUS_STOPS, type CampusStop } from "@/data/campus-tour";
import { cn } from "@/lib/utils";

interface IsometricCampusMapProps {
  selectedStopId: string | null;
  visitedIds: string[];
  onSelectStop: (stop: CampusStop) => void;
  onResetView: () => void;
  onPrev: () => void;
  onNext: () => void;
  onExploreDepartment: () => void;
}

const STOP_VISUALS: Record<
  string,
  {
    leftPct: number;
    topPct: number;
    icon: React.ComponentType<{ className?: string }>;
    shortDesc: string;
  }
> = {
  reception: {
    leftPct: 24,
    topPct: 64,
    icon: UserPlus,
    shortDesc: "Manage every admission from first enquiry to student registration.",
  },
  "main-gate": {
    leftPct: 21,
    topPct: 78,
    icon: ShieldCheck,
    shortDesc: "Verify student, staff, and visitor entry with QR, biometric, and gate passes.",
  },
  "academic-block": {
    leftPct: 58,
    topPct: 39,
    icon: Presentation,
    shortDesc: "Run daily classes, timetables, attendance, homework, and lesson plans.",
  },
  "exam-centre": {
    leftPct: 32,
    topPct: 54,
    icon: FileCheck,
    shortDesc: "Conduct exams, enter marks fast, and publish board-ready report cards.",
  },
  library: {
    leftPct: 58,
    topPct: 65,
    icon: BookOpen,
    shortDesc: "Track book issue/return with barcodes and share digital study resources.",
  },
  accounts: {
    leftPct: 44,
    topPct: 66,
    icon: Wallet,
    shortDesc: "Collect fees online via UPI, issue instant receipts, and manage accounts.",
  },
  "staff-hr": {
    leftPct: 38,
    topPct: 41,
    icon: Users,
    shortDesc: "Manage staff records, biometric attendance, leave approvals, and payroll.",
  },
  transport: {
    leftPct: 72,
    topPct: 73,
    icon: Bus,
    shortDesc: "Organise bus routes, vehicles, drivers, and daily pickup/drop records.",
  },
  "science-infra": {
    leftPct: 79,
    topPct: 53,
    icon: FlaskConical,
    shortDesc: "Monitor science labs, campus assets, equipment, and store inventory.",
  },
  "student-services": {
    leftPct: 82,
    topPct: 29,
    icon: Building2,
    shortDesc: "Manage residential hostels, canteen operations, wellness, and alumni.",
  },
  communication: {
    leftPct: 68,
    topPct: 23,
    icon: MessagesSquare,
    shortDesc: "Send circulars, parent alerts, PTM schedules, and school updates.",
  },
  "principal-office": {
    leftPct: 50,
    topPct: 19,
    icon: Bot,
    shortDesc: "Executive dashboards, governance, audit logs, and SkoolMantra AI.",
  },
  "records-digital": {
    leftPct: 19,
    topPct: 42,
    icon: Award,
    shortDesc: "Generate Transfer Certificates, bonafides, ID cards, and digital records.",
  },
};

export function IsometricCampusMap({
  selectedStopId,
  visitedIds,
  onSelectStop,
  onResetView,
  onPrev,
  onNext,
  onExploreDepartment,
}: IsometricCampusMapProps) {
  const selectedStop =
    CAMPUS_STOPS.find((s) => s.id === selectedStopId) ?? null;
  const selectedVisual = selectedStop
    ? STOP_VISUALS[selectedStop.id]
    : null;
  const SelectedIcon = selectedVisual?.icon ?? Building2;

  // Smooth camera zoom & pan directly onto the selected building
  let cameraTransform = "translate(0%, 0%) scale(1)";
  if (selectedVisual) {
    const tx = Math.max(-24, Math.min(24, (50 - selectedVisual.leftPct) * 0.72));
    const ty = Math.max(-22, Math.min(22, (46 - selectedVisual.topPct) * 0.72));
    cameraTransform = `translate(${tx.toFixed(1)}%, ${ty.toFixed(1)}%) scale(1.42)`;
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#CBE6D8] bg-white shadow-[0_22px_60px_rgba(0,42,32,0.1)]">
      {/* Top HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3EFE8] bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B5A3C] text-white">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="font-heading text-[14px] font-bold text-[#0F1D21]">
              Interactive 3D School Campus
            </p>
            <p className="font-sans text-[11.5px] text-[#526066]">
              Click any building hotspot to zoom in and inspect its modules
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-[#CBE6D8] bg-[#E8F8F0] px-3 py-1 font-sans text-[11.5px] font-bold text-[#0E5A42]">
            {visitedIds.length} / {CAMPUS_STOPS.length} Explored
          </span>
          {selectedStop && (
            <button
              type="button"
              onClick={onResetView}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B5A3C]/30 bg-white px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0B5A3C] transition-colors hover:bg-[#EBF7F1] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Campus</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Isometric 3D School Campus Viewport */}
      <div className="relative aspect-[16/9] min-h-[300px] w-full overflow-hidden bg-[#F7F6F0] sm:min-h-[480px] lg:min-h-[560px]">
        <div
          className="relative h-full w-full transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: cameraTransform, transformOrigin: "50% 50%" }}
        >
          {/* High-Resolution 3D Isometric School Campus Illustration */}
          <img
            src="/images/campus-tour-isometric.jpg?v=1"
            alt="3D isometric illustration of a modern green-and-white Indian school campus with 13 departments"
            className="h-full w-full object-cover select-none"
          />

          {/* 13 Interactive Building Hotspots (Icon + Compact Label) */}
          {CAMPUS_STOPS.map((stop) => {
            const visual = STOP_VISUALS[stop.id];
            if (!visual) return null;
            const Icon = visual.icon;
            const isSelected = stop.id === selectedStopId;
            const isVisited = visitedIds.includes(stop.id);

            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => onSelectStop(stop)}
                aria-label={`Stop ${stop.stopNumber}: ${stop.name}`}
                aria-pressed={isSelected}
                style={{
                  left: `${visual.leftPct}%`,
                  top: `${visual.topPct}%`,
                }}
                className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
              >
                {/* Pulsing Halo when Selected */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full bg-[#16C784]/35 animate-ping"
                  />
                )}

                {/* Compact Circular Icon Pin */}
                <span
                  className={cn(
                    "relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 shadow-[0_6px_18px_rgba(0,42,32,0.28)] transition-all duration-200 group-hover:scale-110",
                    isSelected
                      ? "border-white bg-[#0B5A3C] text-[#6EE7B7] scale-115"
                      : isVisited
                        ? "border-[#0F8A64] bg-white text-[#0F8A64]"
                        : "border-white bg-[#0F8A64] text-white"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>

                {/* Compact Floating Building Label */}
                <span
                  className={cn(
                    "mt-1 rounded-full px-2 py-0.5 font-sans text-[9.5px] sm:text-[10.5px] font-bold whitespace-nowrap shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-all duration-200",
                    isSelected
                      ? "bg-[#0B5A3C] text-white"
                      : "bg-white/95 text-[#0F1D21] group-hover:bg-[#0B5A3C] group-hover:text-white"
                  )}
                >
                  {stop.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM INFORMATION PANEL — Shows Instantly When Any Building Is Selected */}
      {selectedStop && selectedVisual && (
        <div className="border-t border-[#CBE6D8] bg-[#F7FBF9] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Department Icon, Name & Short One-Line Description */}
            <div className="flex items-start gap-3.5 lg:max-w-[440px]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B5A3C] text-[#6EE7B7] shadow-sm">
                <SelectedIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#DFF5E9] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B5A3C]">
                    STOP {selectedStop.stopNumber}
                  </span>
                  <h2 className="font-heading text-[20px] font-bold leading-tight text-[#0F1D21]">
                    {selectedStop.name}
                  </h2>
                </div>
                <p className="mt-1 font-sans text-[13.5px] leading-snug text-[#4B5563]">
                  {selectedVisual.shortDesc}
                </p>
              </div>
            </div>

            {/* Right: Navigation + Primary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous Department"
                className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DCE8E3] bg-white px-3.5 font-sans text-[12.5px] font-semibold text-[#111816] transition-colors hover:border-[#0F8A64] hover:text-[#0F8A64] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next Department"
                className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DCE8E3] bg-white px-3.5 font-sans text-[12.5px] font-semibold text-[#111816] transition-colors hover:border-[#0F8A64] hover:text-[#0F8A64] cursor-pointer"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreDepartment}
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0F8A64] px-5 font-sans text-[13px] font-semibold !text-white shadow-sm transition-all hover:bg-[#0B6B4D] cursor-pointer"
              >
                <span>Explore Department</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <Link
                href="/demo"
                className="inline-flex h-10 items-center rounded-full border border-[#0F8A64]/45 bg-white px-4 font-sans text-[13px] font-semibold text-[#0B5A3C] transition-colors hover:bg-[#EBF7F1]"
              >
                Book a Demo
              </Link>
            </div>
          </div>

          {/* 3–6 Key Features with Icons */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {selectedStop.modules.slice(0, 6).map((mod) => (
              <div
                key={mod}
                className="flex items-center gap-2 rounded-xl border border-[#DCECE4] bg-white px-3 py-2 shadow-2xs"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#0F8A64]"
                  aria-hidden="true"
                />
                <span className="truncate font-sans text-[12px] font-semibold text-[#111816]">
                  {mod}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DEPARTMENT LEGEND — Click Any Location to Focus Camera */}
      <div className="border-t border-[#E3EFE8] bg-white px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CAMPUS_STOPS.map((stop) => {
            const visual = STOP_VISUALS[stop.id];
            const Icon = visual?.icon ?? Building2;
            const isSelected = stop.id === selectedStopId;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => onSelectStop(stop)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-[12px] font-semibold transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#0B5A3C] text-white shadow-xs"
                    : "border border-[#DCECE4] bg-[#F7FBF9] text-[#1F2937] hover:border-[#0F8A64]/45 hover:bg-[#EBF7F1]"
                )}
              >
                <Icon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    isSelected ? "text-[#6EE7B7]" : "text-[#0F8A64]"
                  )}
                  aria-hidden="true"
                />
                <span>{stop.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
