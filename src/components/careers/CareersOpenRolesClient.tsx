"use client";

import React, { useState } from "react";
import { ArrowUpRight, Bell, Clock, MapPin, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface OpenRole {
  id: string;
  department: "Sales" | "Customer Relations" | "Engineering" | "Design";
  title: string;
  description: string;
  location: string;
  type: string;
  href: string;
}

const TABS = [
  "All",
  "Sales",
  "Customer Relations",
  "Engineering",
  "Design",
] as const;

const OPEN_ROLES: OpenRole[] = [
  {
    id: "school-partnerships-executive",
    department: "Sales",
    title: "School Partnerships Executive",
    description:
      "Meet school owners and show them a better way to run their school.",
    location: "Delhi NCR · field",
    type: "Full-time",
    href: "mailto:hello@skoolmantra.com?subject=Application%3A%20School%20Partnerships%20Executive",
  },
  {
    id: "sales-executive-inside-sales",
    department: "Sales",
    title: "Sales Executive — Inside Sales",
    description: "Call schools that asked for a demo and help them say yes.",
    location: "Noida",
    type: "Full-time",
    href: "mailto:hello@skoolmantra.com?subject=Application%3A%20Sales%20Executive%20%E2%80%94%20Inside%20Sales",
  },
  {
    id: "customer-relationship-manager",
    department: "Customer Relations",
    title: "Customer Relationship Manager",
    description: "Be the trusted voice principals call when they need help.",
    location: "Noida",
    type: "Full-time",
    href: "mailto:hello@skoolmantra.com?subject=Application%3A%20Customer%20Relationship%20Manager",
  },
  {
    id: "customer-support-executive-hindi",
    department: "Customer Relations",
    title: "Customer Support Executive (Hindi)",
    description:
      "Solve school questions on call and WhatsApp, quickly and kindly.",
    location: "Noida",
    type: "Full-time",
    href: "mailto:hello@skoolmantra.com?subject=Application%3A%20Customer%20Support%20Executive%20(Hindi)",
  },
];

const FILLED_ROLES = [
  { title: "Senior Full-stack Engineer", department: "Engineering" },
  { title: "AI Engineer — LLMs & MCP", department: "Engineering" },
  { title: "Mobile Engineer — Flutter", department: "Engineering" },
  { title: "Product Designer", department: "Design" },
];

export function CareersOpenRolesClient() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("All");

  const filteredRoles =
    activeTab === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === activeTab);

  return (
    <div>
      {/* Department Filter Tabs */}
      <div className="mt-7 flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-[#F3F4F6] p-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all cursor-pointer",
                  isActive
                    ? "bg-white text-[#1D1D1F] font-semibold shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                    : "text-[#6E6E73] hover:text-[#1D1D1F]"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Open Roles Grid */}
      {filteredRoles.length > 0 ? (
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredRoles.map((role) => {
            const deptColor =
              role.department === "Sales"
                ? "text-[#B54769]"
                : "text-[#B4783C]";
            return (
              <a
                key={role.id}
                href={role.href}
                className="group flex flex-col justify-between rounded-[20px] border border-[#E5E7EB] bg-white p-6 sm:p-7 transition-all hover:border-[#D2D2D7] hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "font-sans text-[12.5px] font-semibold",
                        deptColor
                      )}
                    >
                      {role.department}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6] text-[#59595E] transition-colors group-hover:bg-[#1D1D1F] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-[20px] font-bold tracking-[-0.015em] text-[#1D1D1F]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[14.5px] leading-relaxed text-[#6E6E73]">
                    {role.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 font-sans text-[13px] text-[#86868B]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {role.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {role.type}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      ) : (
        <div className="mt-9 rounded-[20px] border border-[#E5E7EB] bg-[#FAFAFA] p-8 text-center">
          <p className="font-sans text-[15px] text-[#6E6E73]">
            No open roles in {activeTab} right now. Check the filled roles below
            or write to us.
          </p>
        </div>
      )}

      {/* Filled for now Sub-container */}
      <div className="mt-7 rounded-[20px] bg-[#F7F7F7] p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-[17px] font-bold text-[#1D1D1F]">
              Filled for now
            </h3>
            <p className="mt-0.5 font-sans text-[14px] text-[#6E6E73]">
              These teams are full. New roles open often — stay tuned.
            </p>
          </div>

          <a
            href="mailto:hello@skoolmantra.com?subject=Notify%20me%20about%20new%20roles"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-[13.5px] font-medium text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#F5F5F7]"
          >
            <Bell className="h-3.5 w-3.5 text-[#59595E]" />
            Notify me
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {FILLED_ROLES.map((item) => (
            <span
              key={item.title}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-4 py-2 font-sans text-[13.5px]"
            >
              <span className="line-through text-[#6E6E73]">{item.title}</span>
              <span className="text-[#A1A1AA]">· {item.department}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Inline Text Link Below */}
      <p className="mt-7 text-center font-sans text-[14.5px] text-[#6E6E73]">
        Don’t see your role?{" "}
        <a
          href="mailto:hello@skoolmantra.com?subject=Open%20application"
          className="inline-flex items-center gap-0.5 font-medium text-[#3E897E] hover:underline"
        >
          Write to us
          <ChevronRight className="h-4 w-4" />
        </a>
      </p>
    </div>
  );
}
