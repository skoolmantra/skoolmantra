"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
 * Mobile Sticky Bottom Bar (< 768px)
 * Matches Inkwelly's mobile bottom bar: rounded "Ask anything..." pill + sage-teal Demo button.
 */
export function MobileBottomBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/campus-tour")) return null;

  return (
    <div
      aria-label="Quick mobile actions"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#EFEFEF] bg-white/95 backdrop-blur-md px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <Link
          href="/ai"
          className="flex flex-1 items-center gap-2.5 rounded-full bg-[#F4F4F6] px-4 py-2.5 font-sans text-[14px] text-[#6E6E73]"
        >
          <BrandMark className="h-4 w-4 shrink-0" />
          <span>Ask anything...</span>
        </Link>

        <Link
          href="/demo"
          style={{ color: "#FFFFFF" }}
          className="inline-flex items-center justify-center rounded-full bg-[#3E897E] px-6 py-2.5 font-sans text-[14px] font-medium !text-white transition-colors hover:bg-[#327268]"
        >
          Demo
        </Link>
      </div>
    </div>
  );
}
