"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Layers,
  Lightbulb,
  MapPin,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  AI_OFFICE_PROMPTS,
  CAMPUS_STOPS,
  RECEPTION_JOURNEY_STAGES,
  type CampusStop,
} from "@/data/campus-tour";
import { getBuildingKeyPoints } from "@/data/campus-key-points";
import { cn } from "@/lib/utils";

interface CampusStopPanelProps {
  stop: CampusStop;
  onPrev: () => void;
  onNext: () => void;
  onBackToCampus: () => void;
}

export function CampusStopPanel({
  stop,
  onPrev,
  onNext,
  onBackToCampus,
}: CampusStopPanelProps) {
  const keyPoints = getBuildingKeyPoints(stop);
  const [activeKeyPointIdx, setActiveKeyPointIdx] = useState<number | null>(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeAiIdx, setActiveAiIdx] = useState(0);

  // Reset to first key point whenever the user switches buildings
  useEffect(() => {
    setActiveKeyPointIdx(0);
  }, [stop.id]);

  const isReception = stop.id === "reception";
  const isPrincipal = stop.id === "principal-office";

  const activeKeyPoint =
    activeKeyPointIdx !== null ? keyPoints[activeKeyPointIdx] ?? null : null;
  const activeStage = RECEPTION_JOURNEY_STAGES[activeStageIdx];
  const activeAi = AI_OFFICE_PROMPTS[activeAiIdx];

  const handlePrevKeyPoint = () => {
    if (activeKeyPointIdx === null) {
      setActiveKeyPointIdx(keyPoints.length - 1);
      return;
    }
    setActiveKeyPointIdx(
      activeKeyPointIdx === 0 ? keyPoints.length - 1 : activeKeyPointIdx - 1
    );
  };

  const handleNextKeyPoint = () => {
    if (activeKeyPointIdx === null) {
      setActiveKeyPointIdx(0);
      return;
    }
    setActiveKeyPointIdx(
      activeKeyPointIdx === keyPoints.length - 1 ? 0 : activeKeyPointIdx + 1
    );
  };

  return (
    <div className="rounded-[28px] border border-[#CBE6D8] bg-white p-6 shadow-[0_18px_50px_rgba(0,42,32,0.08)] sm:p-8 lg:p-10">
      {/* Top Building Navigation & Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] pb-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToCampus}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E3] bg-[#F7FBF9] px-3.5 py-1.5 font-sans text-[12.5px] font-semibold text-[#111816] transition-colors hover:border-[#0F8A64]/45 hover:bg-[#EBF7F1] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Campus</span>
          </button>

          {activeKeyPoint && (
            <button
              type="button"
              onClick={() => setActiveKeyPointIdx(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0F8A64]/35 bg-white px-3.5 py-1.5 font-sans text-[12.5px] font-semibold text-[#0B5A3C] transition-colors hover:bg-[#EBF7F1] cursor-pointer"
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Building</span>
            </button>
          )}

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-3.5 py-1.5 font-sans text-[12px] font-bold text-[#0E5A42]">
            <MapPin className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            <span>
              Stop {stop.stopNumber} of {CAMPUS_STOPS.length}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[#DCE8E3] bg-white px-3.5 font-sans text-[12.5px] font-semibold text-[#111816] transition-colors hover:border-[#0F8A64] hover:text-[#0F8A64] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Prev Building</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex h-9 items-center gap-1 rounded-full bg-[#0B5A3C] px-4 font-sans text-[12.5px] font-semibold text-white transition-colors hover:bg-[#08452E] cursor-pointer"
          >
            <span className="hidden sm:inline">Next Building</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Building Title & Overview */}
      <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-sans text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F8A64]">
            INSIDE STOP {stop.stopNumber} · CLICK A KEY POINT TO EXPLORE
          </p>
          <h2 className="mt-1.5 font-heading text-3xl sm:text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-[#111816]">
            {stop.name}
          </h2>
          <p className="mt-2 max-w-[680px] font-sans text-[15px] leading-relaxed text-[#4B5563]">
            {stop.description}
          </p>
        </div>

        <Link
          href="/demo"
          style={{ color: "#FFFFFF" }}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-6 font-sans text-[14px] font-semibold !text-white shadow-[0_8px_22px_rgba(15,138,100,0.26)] transition-all hover:-translate-y-0.5 hover:bg-[#0B6B4D] whitespace-nowrap"
        >
          <span>Book a Demo</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* INTERACTIVE KEY POINTS INSIDE THIS BUILDING */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Clickable Key Points List */}
        <div className="lg:col-span-5 space-y-2.5">
          <p className="inline-flex items-center gap-1.5 font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#6B7280]">
            <Layers className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            <span>Key Points in {stop.shortName} ({keyPoints.length})</span>
          </p>

          {keyPoints.map((kp, idx) => {
            const isSelected = idx === activeKeyPointIdx;
            return (
              <button
                key={kp.id}
                type="button"
                onClick={() => setActiveKeyPointIdx(idx)}
                className={cn(
                  "group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-[#0F8A64] bg-[#EBF7F1] shadow-[0_6px_18px_rgba(15,138,100,0.1)]"
                    : "border-[#E5EAE8] bg-white hover:-translate-y-0.5 hover:border-[#0F8A64]/45 hover:bg-[#FAFDFB]"
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-[12px] font-bold transition-colors",
                      isSelected
                        ? "bg-[#0B5A3C] text-[#6EE7B7]"
                        : "bg-[#E8F6EF] text-[#0F8A64] group-hover:bg-[#0F8A64] group-hover:text-white"
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[15px] font-bold text-[#111816]">
                      {kp.title}
                    </p>
                    <p className="truncate font-sans text-[12px] text-[#526066]">
                      {kp.whatItDoes}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform",
                    isSelected
                      ? "text-[#0B5A3C] translate-x-0.5"
                      : "text-[#9CA3AF] group-hover:text-[#0F8A64]"
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right: Click-to-Explain Detailed Key Point Card */}
        <div className="lg:col-span-7">
          {activeKeyPoint ? (
            <div
              key={activeKeyPoint.id}
              className="flex h-full flex-col justify-between rounded-[24px] border border-[#CBE6D8] bg-[#F7FBF9] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCECE4] pb-4">
                  <span className="rounded-full bg-[#0B5A3C] px-3 py-1 font-mono text-[11px] font-bold text-[#6EE7B7]">
                    KEY POINT {(activeKeyPointIdx ?? 0) + 1} OF{" "}
                    {keyPoints.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrevKeyPoint}
                      className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DCE8E3] bg-white px-3 font-sans text-[12px] font-semibold text-[#111816] hover:border-[#0F8A64] hover:text-[#0F8A64] cursor-pointer"
                    >
                      <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextKeyPoint}
                      className="inline-flex h-8 items-center gap-1 rounded-full bg-[#0F8A64] px-3.5 font-sans text-[12px] font-semibold text-white hover:bg-[#0B6B4D] cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-bold text-[#111816]">
                  {activeKeyPoint.title}
                </h3>

                {/* What it does */}
                <div className="mt-4">
                  <p className="font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#0E5A42]">
                    What It Does
                  </p>
                  <p className="mt-1 font-sans text-[14.5px] leading-relaxed text-[#1F2937]">
                    {activeKeyPoint.whatItDoes}
                  </p>
                </div>

                {/* How it works */}
                <div className="mt-4">
                  <p className="inline-flex items-center gap-1.5 font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#0E5A42]">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>How It Works</span>
                  </p>
                  <p className="mt-1 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                    {activeKeyPoint.howItWorks}
                  </p>
                </div>

                {/* Important Capabilities */}
                <div className="mt-4">
                  <p className="font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#0E5A42]">
                    Important Capabilities
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeKeyPoint.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 font-sans text-[13.5px] text-[#1F2937]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F8A64]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practical Benefit for the School */}
                <div className="mt-5 rounded-2xl border border-[#CBE6D8] bg-white p-4">
                  <p className="inline-flex items-center gap-1.5 font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#0F8A64]">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Practical Benefit for Your School</span>
                  </p>
                  <p className="mt-1 font-sans text-[14px] font-medium text-[#111816]">
                    {activeKeyPoint.schoolBenefit}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-[24px] border border-dashed border-[#CBE6D8] bg-[#FAFDFB] p-8 text-center">
              <Building2
                className="h-10 w-10 text-[#0F8A64]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-xl font-bold text-[#111816]">
                Select a Key Point on the Left
              </h3>
              <p className="mt-1.5 max-w-[380px] font-sans text-[14px] text-[#4B5563]">
                Click any module inside {stop.name} to see what it does, how it
                works, and how it helps your school.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* STOP 01 RECEPTION — 7-STAGE INTERACTIVE ADMISSION JOURNEY */}
      {isReception && (
        <div className="mt-10 border-t border-[#EAEAEA] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-sans text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F8A64]">
                INTERACTIVE ADMISSION JOURNEY
              </p>
              <h3 className="mt-1 font-heading text-2xl font-bold text-[#111816]">
                Parent Enquiry to Parent Account Activation
              </h3>
            </div>
            <span className="rounded-full bg-[#E5F6EE] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#0E5A42]">
              7 Connected Stages
            </span>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {RECEPTION_JOURNEY_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={cn(
                    "shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 font-sans text-[12.5px] font-semibold transition-all cursor-pointer",
                    isCurrent
                      ? "bg-[#0B5A3C] text-white shadow-sm"
                      : "border border-[#DCECE4] bg-[#F7FBF9] text-[#374151] hover:border-[#0F8A64]/45"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold",
                      isCurrent
                        ? "bg-[#16C784] text-[#052E23]"
                        : "bg-[#DFF3E8] text-[#0B5A3C]"
                    )}
                  >
                    {stage.step}
                  </span>
                  <span>{stage.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 rounded-2xl border border-[#DCECE4] bg-[#F5FBF8] p-5 sm:p-6 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-white px-3 py-0.5 font-sans text-[11px] font-bold text-[#0F8A64] border border-[#DCECE4]">
                  Stage {activeStage.step} of 7
                </span>
                <h4 className="mt-3 font-heading text-xl font-bold text-[#111816]">
                  {activeStage.title}
                </h4>
                <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                  {activeStage.description}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeStageIdx === 0}
                  onClick={() => setActiveStageIdx((i) => Math.max(0, i - 1))}
                  className="rounded-full border border-[#DCE8E3] bg-white px-3.5 py-1.5 font-sans text-[12px] font-semibold text-[#111816] disabled:opacity-40 cursor-pointer"
                >
                  Prev Stage
                </button>
                <button
                  type="button"
                  disabled={
                    activeStageIdx === RECEPTION_JOURNEY_STAGES.length - 1
                  }
                  onClick={() =>
                    setActiveStageIdx((i) =>
                      Math.min(RECEPTION_JOURNEY_STAGES.length - 1, i + 1)
                    )
                  }
                  className="rounded-full bg-[#0F8A64] px-4 py-1.5 font-sans text-[12px] font-semibold text-white disabled:opacity-40 cursor-pointer"
                >
                  Next Stage
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#DCECE4] bg-white p-4 sm:p-5 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#EFEFEF] pb-3">
                <p className="font-heading text-[14px] font-bold text-[#111816]">
                  {activeStage.previewTitle}
                </p>
                <span className="rounded-full bg-[#E5F6EE] px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#0E5A42]">
                  {activeStage.previewMetric}
                </span>
              </div>
              <div className="mt-3.5 space-y-2">
                {activeStage.previewRows.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#EFEFEF] bg-[#FAFDFB] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-heading text-[12.5px] font-bold text-[#111816]">
                        {r.label}
                      </p>
                      <p className="truncate font-sans text-[11px] text-[#526066]">
                        {r.meta}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#E5F6EE] px-2.5 py-0.5 font-sans text-[10.5px] font-semibold text-[#0E5A42]">
                      {r.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STOP 12 PRINCIPAL'S OFFICE — AI SCHOOL ASSISTANT CONCEPT */}
      {isPrincipal && (
        <div className="mt-10 border-t border-[#EAEAEA] pt-8">
          <div className="rounded-[24px] border border-[#CBE6D8] bg-gradient-to-br from-[#073B2C] to-[#0B523D] p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16C784]/20 text-[#6EE7B7]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold !text-white">
                    AI School Assistant Concept
                  </h3>
                  <p className="font-sans text-[12.5px] text-[#B8D8CC]">
                    Interactive concept preview using simulated demo data (Coming Soon)
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1 font-sans text-[11px] font-bold text-[#D1FAE5]">
                Simulated Demo Data
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {AI_OFFICE_PROMPTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveAiIdx(idx)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 font-sans text-[12px] font-semibold transition-all cursor-pointer",
                    idx === activeAiIdx
                      ? "bg-white text-[#073B2C]"
                      : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                  )}
                >
                  {item.question}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
              <p className="font-sans text-[14.5px] font-medium text-white">
                {activeAi.summary}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {activeAi.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-white/10 px-3.5 py-2.5"
                  >
                    <p className="font-sans text-[11px] text-[#B8D8CC]">
                      {m.label}
                    </p>
                    <p className="mt-0.5 font-heading text-[18px] font-bold text-[#6EE7B7]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
