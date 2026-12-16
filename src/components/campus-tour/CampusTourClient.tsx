"use client";

import React, { useEffect, useState } from "react";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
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
  Lightbulb,
  MessagesSquare,
  Presentation,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { CAMPUS_STOPS, type CampusStop } from "@/data/campus-tour";
import { getBuildingKeyPoints } from "@/data/campus-key-points";
import { cn } from "@/lib/utils";

const STOP_VISUALS: Record<
  string,
  {
    leftPct: number;
    topPct: number;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  reception: { leftPct: 24, topPct: 64, icon: UserPlus },
  "main-gate": { leftPct: 21, topPct: 78, icon: ShieldCheck },
  "academic-block": { leftPct: 58, topPct: 39, icon: Presentation },
  "exam-centre": { leftPct: 32, topPct: 54, icon: FileCheck },
  library: { leftPct: 58, topPct: 65, icon: BookOpen },
  accounts: { leftPct: 44, topPct: 66, icon: Wallet },
  "staff-hr": { leftPct: 38, topPct: 41, icon: Users },
  transport: { leftPct: 72, topPct: 73, icon: Bus },
  "science-infra": { leftPct: 79, topPct: 53, icon: FlaskConical },
  "student-services": { leftPct: 82, topPct: 29, icon: Building2 },
  communication: { leftPct: 68, topPct: 23, icon: MessagesSquare },
  "principal-office": { leftPct: 50, topPct: 19, icon: Bot },
  "records-digital": { leftPct: 19, topPct: 42, icon: Award },
};

export function CampusTourClient() {
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [activeKeyPointIdx, setActiveKeyPointIdx] = useState<number>(0);

  const selectedIndex = CAMPUS_STOPS.findIndex((s) => s.id === selectedStopId);
  const selectedStop =
    selectedIndex >= 0 ? CAMPUS_STOPS[selectedIndex] : null;
  const selectedVisual = selectedStop
    ? STOP_VISUALS[selectedStop.id]
    : null;
  const keyPoints = selectedStop ? getBuildingKeyPoints(selectedStop) : [];
  const activeKeyPoint = keyPoints[activeKeyPointIdx] ?? keyPoints[0] ?? null;

  useEffect(() => {
    setActiveKeyPointIdx(0);
  }, [selectedStopId]);

  const handleSelectStop = (stop: CampusStop) => {
    setSelectedStopId(stop.id);
    setVisitedIds((prev) =>
      prev.includes(stop.id) ? prev : [...prev, stop.id]
    );
  };

  const handlePrevBuilding = () => {
    const nextIdx =
      selectedIndex <= 0 ? CAMPUS_STOPS.length - 1 : selectedIndex - 1;
    handleSelectStop(CAMPUS_STOPS[nextIdx]);
  };

  const handleNextBuilding = () => {
    const nextIdx =
      selectedIndex < 0 || selectedIndex >= CAMPUS_STOPS.length - 1
        ? 0
        : selectedIndex + 1;
    handleSelectStop(CAMPUS_STOPS[nextIdx]);
  };

  const handlePrevKeyPoint = () => {
    setActiveKeyPointIdx((i) => (i === 0 ? keyPoints.length - 1 : i - 1));
  };

  const handleNextKeyPoint = () => {
    setActiveKeyPointIdx((i) => (i === keyPoints.length - 1 ? 0 : i + 1));
  };

  // Smooth camera zoom & pan onto selected building
  let cameraTransform = "translate(0%, 0%) scale(1)";
  if (selectedVisual) {
    const tx = Math.max(-24, Math.min(24, (50 - selectedVisual.leftPct) * 0.72));
    const ty = Math.max(-22, Math.min(22, (46 - selectedVisual.topPct) * 0.72));
    cameraTransform = `translate(${tx.toFixed(1)}%, ${ty.toFixed(1)}%) scale(1.45)`;
  }

  return (
    <div id="campus-tour" className="w-full bg-white overflow-x-clip scroll-mt-24">
      {/* Compact Header Strip so the Interactive Campus & Key Points fit in ONE Viewport */}
      <section className="w-full border-t border-b border-[#E3F1EA] bg-gradient-to-b from-[#EFFAF4] to-white py-5 sm:py-6">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE6D8] bg-white px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E5A42]">
              <Compass className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
              <span>SCHOOL OS · CAMPUS TOUR</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight tracking-[-0.025em] text-[#0F1D21]">
              Experience the Future of{" "}
              <span className="text-[#0F8A64]">School Management</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#CBE6D8] bg-[#E8F8F0] px-3.5 py-1.5 font-sans text-[12px] font-bold text-[#0E5A42]">
              {visitedIds.length} / {CAMPUS_STOPS.length} Explored
            </span>
            <RequestEarlyAccessButton
              style={{ color: "#FFFFFF" }}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-5 font-sans text-[13.5px] font-semibold !text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0B6B4D] cursor-pointer"
            >
              <span>Request Early Access</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </RequestEarlyAccessButton>
          </div>
        </div>
      </section>

      {/* Main Above-the-Fold Interactive Campus & Split-Screen Building Explorer */}
      <section className="w-full bg-white pt-5 pb-12 sm:pt-6 sm:pb-16">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[24px] border border-[#CBE6D8] bg-white shadow-[0_18px_50px_rgba(0,42,32,0.08)]">
            {/* Split-Screen Grid when a building is selected; Full-Width Campus when exploring overview */}
            <div
              className={cn(
                "grid grid-cols-1",
                selectedStop ? "lg:grid-cols-12" : "lg:grid-cols-1"
              )}
            >
              {/* LEFT (or FULL): 3D Isometric School Campus Visual */}
              <div
                className={cn(
                  "relative flex flex-col bg-[#F7F6F0]",
                  selectedStop
                    ? "lg:col-span-6 xl:col-span-7 lg:border-r lg:border-[#DCECE4]"
                    : "w-full"
                )}
              >
                {/* Floating Top-Left Back to Campus / Prev / Next Controls */}
                {selectedStop && (
                  <div className="absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedStopId(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE6D8] bg-white/95 px-3.5 py-1.5 font-sans text-[12px] font-bold text-[#0B5A3C] shadow-md backdrop-blur-sm transition-colors hover:bg-[#EBF7F1] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back to Campus</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevBuilding}
                        aria-label="Previous Building"
                        className="inline-flex h-8 items-center gap-1 rounded-full border border-[#CBE6D8] bg-white/95 px-3 font-sans text-[11.5px] font-semibold text-[#111816] shadow-md backdrop-blur-sm hover:border-[#0F8A64] hover:text-[#0F8A64] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextBuilding}
                        aria-label="Next Building"
                        className="inline-flex h-8 items-center gap-1 rounded-full bg-[#0B5A3C] px-3.5 font-sans text-[11.5px] font-semibold text-white shadow-md hover:bg-[#08452E] cursor-pointer"
                      >
                        <span className="hidden sm:inline">Next</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Isometric 3D Campus Image + 13 Clickable Building Hotspots */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F7F6F0]">
                  <div
                    className="relative h-full w-full transition-transform duration-700 ease-out motion-reduce:transition-none"
                    style={{
                      transform: cameraTransform,
                      transformOrigin: "50% 50%",
                    }}
                  >
                    <img
                      src="/images/campus-tour-isometric.jpg?v=1"
                      alt="3D isometric illustration of a modern green-and-white Indian school campus"
                      className="h-full w-full object-contain select-none"
                    />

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
                          onClick={() => handleSelectStop(stop)}
                          aria-label={`Stop ${stop.stopNumber}: ${stop.name}`}
                          aria-pressed={isSelected}
                          style={{
                            left: `${visual.leftPct}%`,
                            top: `${visual.topPct}%`,
                          }}
                          className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                        >
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -inset-2 rounded-full bg-[#16C784]/35 animate-ping"
                            />
                          )}
                          <span
                            className={cn(
                              "relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 shadow-[0_6px_16px_rgba(0,42,32,0.28)] transition-all duration-200 group-hover:scale-110",
                              isSelected
                                ? "border-white bg-[#0B5A3C] text-[#6EE7B7] scale-115"
                                : isVisited
                                  ? "border-[#0F8A64] bg-white text-[#0F8A64]"
                                  : "border-white bg-[#0F8A64] text-white"
                            )}
                          >
                            <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                          </span>
                          <span
                            className={cn(
                              "mt-1 rounded-full px-2 py-0.5 font-sans text-[9.5px] sm:text-[10px] font-bold whitespace-nowrap shadow-sm transition-all duration-200",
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
              </div>

              {/* RIGHT (Split-Screen): Immediately Visible Key Points + Live Explanation */}
              {selectedStop && activeKeyPoint && (
                <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between bg-white p-5 sm:p-6">
                  <div>
                    {/* Building Header */}
                    <div className="flex items-start justify-between gap-3 border-b border-[#EAEAEA] pb-3.5">
                      <div>
                        <span className="inline-block rounded-full bg-[#E5F6EE] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#0E5A42]">
                          STOP {selectedStop.stopNumber} OF {CAMPUS_STOPS.length}
                        </span>
                        <h2 className="mt-1.5 font-heading text-xl sm:text-2xl font-bold leading-tight text-[#0F1D21]">
                          {selectedStop.name}
                        </h2>
                        <p className="mt-1 font-sans text-[13px] text-[#4B5563]">
                          {selectedStop.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Immediately Visible Clickable Key Points */}
                    <div className="mt-4">
                      <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                        Select a Key Point ({keyPoints.length})
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {keyPoints.map((kp, idx) => {
                          const isCurrent = idx === activeKeyPointIdx;
                          return (
                            <button
                              key={kp.id}
                              type="button"
                              onClick={() => setActiveKeyPointIdx(idx)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-[12px] font-semibold transition-all cursor-pointer",
                                isCurrent
                                  ? "bg-[#0B5A3C] text-white shadow-xs"
                                  : "border border-[#DCECE4] bg-[#F7FBF9] text-[#1F2937] hover:border-[#0F8A64]/50 hover:bg-[#EBF7F1]"
                              )}
                            >
                              <span
                                className={cn(
                                  "font-mono text-[10.5px] font-bold",
                                  isCurrent ? "text-[#6EE7B7]" : "text-[#0F8A64]"
                                )}
                              >
                                0{idx + 1}
                              </span>
                              <span>{kp.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Live Key Point Explanation Card (Updates In Place, Zero Scrolling) */}
                    <div
                      key={activeKeyPoint.id}
                      className="mt-4 rounded-2xl border border-[#CBE6D8] bg-[#F7FBF9] p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-[18px] font-bold text-[#111816]">
                          {activeKeyPoint.title}
                        </h3>
                        <span className="shrink-0 font-mono text-[11px] font-bold text-[#0F8A64]">
                          {activeKeyPointIdx + 1}/{keyPoints.length}
                        </span>
                      </div>

                      <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-[#1F2937]">
                        {activeKeyPoint.whatItDoes}
                      </p>

                      <div className="mt-3">
                        <p className="inline-flex items-center gap-1 font-sans text-[11px] font-bold uppercase tracking-wider text-[#0E5A42]">
                          <Wrench className="h-3 w-3" aria-hidden="true" />
                          <span>How It Works</span>
                        </p>
                        <p className="mt-0.5 font-sans text-[13px] leading-snug text-[#4B5563]">
                          {activeKeyPoint.howItWorks}
                        </p>
                      </div>

                      <ul className="mt-3 space-y-1.5">
                        {activeKeyPoint.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 font-sans text-[12.5px] text-[#1F2937]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F8A64]"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3.5 rounded-xl border border-[#DCECE4] bg-white px-3.5 py-2.5">
                        <p className="inline-flex items-center gap-1 font-sans text-[10.5px] font-bold uppercase tracking-wider text-[#0F8A64]">
                          <Lightbulb className="h-3 w-3" aria-hidden="true" />
                          <span>School Benefit</span>
                        </p>
                        <p className="mt-0.5 font-sans text-[13px] font-medium text-[#111816]">
                          {activeKeyPoint.schoolBenefit}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Key Point Navigation + Demo CTA */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#EAEAEA] pt-3.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevKeyPoint}
                        className="inline-flex h-9 items-center gap-1 rounded-full border border-[#DCE8E3] bg-white px-3 font-sans text-[12px] font-semibold text-[#111816] hover:border-[#0F8A64] hover:text-[#0F8A64] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Prev Point</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextKeyPoint}
                        className="inline-flex h-9 items-center gap-1 rounded-full bg-[#0F8A64] px-3.5 font-sans text-[12px] font-semibold text-white hover:bg-[#0B6B4D] cursor-pointer"
                      >
                        <span>Next Point</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <RequestEarlyAccessButton
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0F8A64]/45 bg-[#EBF7F1] px-4 font-sans text-[12.5px] font-bold text-[#0B5A3C] transition-colors hover:bg-[#DCF3E6] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Request Early Access</span>
                    </RequestEarlyAccessButton>
                  </div>
                </div>
              )}
            </div>

            {/* Department Legend Bar — All 13 Buttons Completely Visible (No Clipping) */}
            <div className="border-t border-[#E3EFE8] bg-white px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {CAMPUS_STOPS.map((stop) => {
                  const visual = STOP_VISUALS[stop.id];
                  const Icon = visual?.icon ?? Building2;
                  const isSelected = stop.id === selectedStopId;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => handleSelectStop(stop)}
                      className={cn(
                        "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-[11.5px] font-semibold transition-all cursor-pointer",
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
        </div>
      </section>
    </div>
  );
}
