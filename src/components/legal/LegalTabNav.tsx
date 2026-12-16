"use client";

import React from "react";
import Link from "next/link";
import { Lock, RotateCcw, Scale, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type LegalTab = "privacy" | "security" | "terms" | "refund";

const TABS: {
  id: LegalTab;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "privacy",
    label: "Privacy Policy",
    href: "/privacy-policy",
    icon: ShieldCheck,
  },
  {
    id: "security",
    label: "Data Security",
    href: "/data-security",
    icon: Lock,
  },
  {
    id: "terms",
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
    icon: Scale,
  },
  {
    id: "refund",
    label: "Refund & Cancellation",
    href: "/refund-policy",
    icon: RotateCcw,
  },
];

export function LegalTabNav({
  activeTab,
}: {
  activeTab: LegalTab;
  onSelectTab?: (tab: LegalTab) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Legal and policy documents"
      className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            role="tab"
            aria-selected={isActive}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-[13.5px] font-semibold transition-all duration-200 whitespace-nowrap",
              isActive
                ? "border-[#0F8A64] bg-[#0F8A64] !text-white shadow-[0_6px_16px_rgba(15,138,100,0.22)]"
                : "border-[#D6E8DF] bg-white text-[#374151] hover:border-[#0F8A64]/55 hover:bg-[#F4FBF7] hover:text-[#0F8A64]"
            )}
          >
            <Icon
              className={cn(
                "h-3.5 w-3.5",
                isActive ? "text-white" : "text-[#0F8A64]"
              )}
              aria-hidden="true"
            />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
