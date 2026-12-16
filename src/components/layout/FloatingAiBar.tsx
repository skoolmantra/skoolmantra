"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowRight, X } from "lucide-react";

const QUICK_PROMPTS = [
  "Show me this month's attendance summary",
  "Generate Term 2 fee collection report",
  "Explore SkoolMantra School OS modules",
];

function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke="#3E897E"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Centered Floating Bottom AI Bar (Desktop & Tablet >= 768px)
 * Matches Inkwelly's centered white pill bar with brand mark + "Ask anything..." + grey circular up-arrow.
 */
export function FloatingAiBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hiddenByFooter, setHiddenByFooter] = useState(false);

  useEffect(() => {
    const target = document.getElementById("footer-bottom-bar");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHiddenByFooter(entry.isIntersecting);
        if (entry.isIntersecting) setOpen(false);
      },
      { threshold: 0.05 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (pathname?.startsWith("/campus-tour") || hiddenByFooter) return null;

  return (
    <div className="hidden md:flex flex-col items-center fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="SkoolMantra AI Quick Preview"
          className="mb-3 w-[340px] rounded-2xl border border-[#E5E5EA] bg-white p-4 shadow-[0_12px_36px_rgba(0,0,0,0.12)]"
        >
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <div className="flex items-center gap-2">
              <BrandMark className="h-4 w-4" />
              <span className="font-heading text-sm font-bold text-[#1D1D1F]">
                SkoolMantra AI
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI preview"
              className="rounded-full p-1 text-[#59595E] hover:bg-[#F5F5F7] hover:text-[#1D1D1F] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 space-y-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <Link
                key={prompt}
                href="/ai"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-neutral-100 bg-[#F9FAFB] px-3 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#3E897E]/40 hover:bg-[#E6F4F1]/40"
              >
                <span className="truncate pr-2">{prompt}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#3E897E]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-[320px] items-center justify-between rounded-full border border-[#E8E8EC] bg-white/95 backdrop-blur-md pl-4 pr-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_10px_36px_rgba(0,0,0,0.12)] cursor-pointer"
      >
        <span className="inline-flex items-center gap-2.5">
          <BrandMark className="h-4 w-4" />
          <span className="font-sans text-[14px] text-[#6E6E73]">
            Ask anything...
          </span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E5E5EA] text-[#6E6E73]"
        >
          <ArrowUp className="h-4 w-4" />
        </span>
      </button>
    </div>
  );
}
