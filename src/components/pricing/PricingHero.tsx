import React from "react";
import { RequestEarlyAccessButton } from "@/components/early-access/RequestEarlyAccessButton";
import {
  ArrowUpRight,
  Bell,
  Bus,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Infinity as InfinityIcon,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Smartphone,
  Tag,
  User,
  Users,
  Zap,
} from "lucide-react";

const FEATURE_PILLS = [
  { icon: InfinityIcon, label: "All Modules\nIncluded" },
  { icon: Smartphone, label: "Five Mobile\nApps" },
  { icon: ShieldCheck, label: "No Hidden\nCosts" },
  { icon: Zap, label: "Go Live\nFast" },
];

const BOTTOM_BENEFITS = [
  { icon: Rocket, label: "₹0 Migration & Setup" },
  { icon: Calendar, label: "Go Live in the Next Working Day" },
  { icon: ShieldCheck, label: "90-Day Pilot with Refund" },
];

export function PricingHero() {
  return (
    <section
      aria-label="Simple Pricing — One Complete Platform. One Transparent Price."
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F8FDFA] to-[#EFFAF4] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-18"
    >
      <div className="mx-auto w-full max-w-[1340px] px-4 sm:px-6 lg:px-[4%]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6">
            {/* Simple Pricing Pill */}
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F7EE] px-4 py-1.5 font-sans text-[13px] font-bold text-[#0E5A42]">
              <Tag className="h-3.5 w-3.5 text-[#0F8A46]" aria-hidden="true" />
              <span>Simple Pricing</span>
            </span>

            {/* 2-Line Headline */}
            <h1 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-[56px] xl:text-[60px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0F1D21]">
              <span className="block">One Complete Platform.</span>
              <span className="block text-[#0F8A46]">
                One Transparent Price.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-[560px] font-sans text-[16px] sm:text-[17.5px] leading-relaxed text-[#4B5563]">
              All{" "}
              <strong className="font-bold text-[#111816]">
                42 modules. All five mobile apps.
              </strong>{" "}
              Everything your school needs to run, grow and stay ahead — at one
              simple per-student price.
            </p>

            {/* 4 Feature Highlight Pills */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FEATURE_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.label}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#E5EAE8] bg-white px-3.5 py-2.5 shadow-2xs"
                  >
                    <Icon
                      className="h-5 w-5 shrink-0 text-[#0F8A46]"
                      aria-hidden="true"
                    />
                    <span className="whitespace-pre-line font-sans text-[12px] font-bold leading-tight text-[#111816]">
                      {pill.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Early Access Banner */}
            <div className="mt-6 rounded-2xl border border-[#CBE6D8] bg-[#ECF8F1] px-4 py-3">
              <p className="font-heading text-[15.5px] font-bold text-[#0B5A28]">
                Start with Early Access. It&apos;s Free.
              </p>
              <p className="mt-0.5 font-sans text-[13px] text-[#1E3A2F]">
                Connect with us to learn about joining the School OS Early Access
                programme.
              </p>
            </div>

            {/* 2 CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <RequestEarlyAccessButton
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B8A42] to-[#087236] px-8 font-sans text-[15.5px] font-bold !text-white shadow-[0_10px_26px_rgba(11,138,66,0.28)] transition-all hover:brightness-105 whitespace-nowrap cursor-pointer"
              >
                <span>Request Early Access</span>
                <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
              </RequestEarlyAccessButton>
            </div>
          </div>

          {/* RIGHT COLUMN — Laptop + Overlapping Mobile App Mockup */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[620px] pt-6 pb-4">
              {/* Soft Mint Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-6 h-[320px] w-[320px] rounded-full bg-[#D7F4E5]/85 blur-2xl"
              />

              {/* 3 Emerald Spark Dashes Top-Right */}
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -top-1 right-6 z-20 h-9 w-9 text-[#0F8A46]"
              >
                <path
                  d="M8 22L12 8M18 24L26 12M24 29L34 25"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>

              {/* Silver Laptop */}
              <div className="relative z-10 w-[90%] rounded-t-[18px] border-[6px] border-[#181B1A] bg-[#181B1A] shadow-[0_24px_56px_rgba(0,42,32,0.16)]">
                <div className="grid grid-cols-12 overflow-hidden rounded-[10px] bg-white min-h-[260px] sm:min-h-[290px]">
                  {/* Dark Forest Green Sidebar */}
                  <aside className="col-span-3 bg-[#093D2D] p-2.5 text-white space-y-1">
                    <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
                      <GraduationCap className="h-3.5 w-3.5 text-[#6EE7B7]" />
                      <span className="font-heading text-[10.5px] font-bold truncate">
                        SkoolMantra
                      </span>
                    </div>
                    {[
                      { n: "Dashboard", a: true },
                      { n: "Students", a: false },
                      { n: "Academics", a: false },
                      { n: "Fees & Finance", a: false },
                      { n: "Examinations", a: false },
                      { n: "HR & Staff", a: false },
                      { n: "Transport", a: false },
                      { n: "Reports", a: false },
                    ].map((item) => (
                      <div
                        key={item.n}
                        className={
                          item.a
                            ? "rounded-md bg-[#0F8A46] px-2 py-1 font-sans text-[8.5px] font-semibold text-white"
                            : "rounded-md px-2 py-1 font-sans text-[8.5px] text-[#B6D4C9] truncate"
                        }
                      >
                        {item.n}
                      </div>
                    ))}
                  </aside>

                  {/* Dashboard Preview */}
                  <div className="col-span-9 bg-[#FAFDFB] p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-[13px] font-bold text-[#111816]">
                        Dashboard
                      </span>
                      <div className="flex items-center gap-2 text-[#4B5563]">
                        <Bell className="h-3.5 w-3.5" />
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0F8A46] text-white">
                          <User className="h-3 w-3" />
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { l: "Students", v: "Synced" },
                        { l: "Teachers", v: "Active" },
                        { l: "Classes", v: "Ready" },
                        { l: "Fee Collection", v: "Live" },
                      ].map((k) => (
                        <div
                          key={k.l}
                          className="rounded-lg border border-[#EFEFEF] bg-white p-2"
                        >
                          <p className="font-sans text-[7.5px] text-[#6B7280]">
                            {k.l}
                          </p>
                          <p className="mt-0.5 font-heading text-[11px] font-bold text-[#111816]">
                            {k.v}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-12 gap-2">
                      <div className="col-span-7 rounded-lg border border-[#EFEFEF] bg-white p-2.5">
                        <svg
                          viewBox="0 0 180 60"
                          fill="none"
                          aria-hidden="true"
                          className="h-14 w-full"
                        >
                          <path
                            d="M4 50 L36 36 L68 42 L102 22 L138 28 L174 10"
                            stroke="#0F8A46"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="col-span-5 rounded-lg border border-[#EFEFEF] bg-white p-2.5 space-y-1.5">
                        <p className="font-heading text-[9px] font-bold text-[#111816]">
                          Today&apos;s Activity
                        </p>
                        {[
                          "New Admission",
                          "Fee Payments",
                          "Attendance Updated",
                          "Notices Sent",
                        ].map((act) => (
                          <div
                            key={act}
                            className="flex items-center gap-1 font-sans text-[7.5px] text-[#374151]"
                          >
                            <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#0F8A46]" />
                            <span className="truncate">{act}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative z-10 h-3 w-[94%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] shadow-lg" />

              {/* Overlapping White Mobile App Mockup on Right */}
              <div className="hidden sm:flex absolute right-0 bottom-0 z-20 w-[144px] rounded-[26px] border-[5px] border-[#181B1A] bg-white shadow-2xl overflow-hidden flex-col justify-between min-h-[255px]">
                <div className="p-3.5 text-center">
                  <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-[#181B1A]" />
                  <p className="inline-flex items-center gap-1 font-heading text-[11px] font-bold text-[#111816]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#0F8A46]" />
                    SkoolMantra
                  </p>
                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    {[
                      { label: "Student", icon: GraduationCap, bg: "bg-[#2563EB]" },
                      { label: "Parent", icon: Users, bg: "bg-[#EC4899]" },
                      { label: "Teacher", icon: User, bg: "bg-[#0F8A46]" },
                      { label: "Driver", icon: Bus, bg: "bg-[#EAB308]" },
                    ].map((r) => {
                      const RIcon = r.icon;
                      return (
                        <div key={r.label} className="flex flex-col items-center">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${r.bg}`}
                          >
                            <RIcon className="h-4.5 w-4.5" />
                          </span>
                          <span className="mt-1 font-sans text-[8px] font-semibold text-[#111816]">
                            {r.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="border-t border-[#EFEFEF] py-2 text-center font-sans text-[7.5px] text-[#6B7280]">
                  5 Role Apps Included
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Horizontal Benefit Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#DCECE4] pt-7 sm:grid-cols-3 sm:divide-x sm:divide-[#DCECE4]">
          {BOTTOM_BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.label}
                className="flex items-center justify-center gap-3 px-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F6EC] text-[#0F8A46]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-[15.5px] font-bold text-[#111816]">
                  {b.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
