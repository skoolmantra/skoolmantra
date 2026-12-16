import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CreditCard,
  FileBarChart2,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke="#0F7657"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const SIDEBAR_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Students", icon: Users, active: false },
  { label: "Academics", icon: BookOpen, active: false },
  { label: "Finance", icon: Wallet, active: false },
  { label: "HR & Payroll", icon: CreditCard, active: false },
  { label: "Communication", icon: MessageSquare, active: false },
  { label: "Reports", icon: FileBarChart2, active: false },
];

const KPI_CARDS = [
  {
    value: "2,348",
    label: "Students",
    icon: Users,
    dotBg: "bg-[#E6F4EE]",
    dotText: "text-[#0F7657]",
  },
  {
    value: "146",
    label: "Teachers",
    icon: GraduationCap,
    dotBg: "bg-[#FEF3DC]",
    dotText: "text-[#B4781C]",
  },
  {
    value: "28",
    label: "Classes",
    icon: BookOpen,
    dotBg: "bg-[#E8F5EC]",
    dotText: "text-[#1A7F5A]",
  },
  {
    value: "₹12.4L",
    label: "Fees Collected",
    icon: Wallet,
    dotBg: "bg-[#FDF3D7]",
    dotText: "text-[#A16207]",
  },
];

const TODAY_ACTIONS = [
  "Approve fee payments",
  "Review admission enquiries",
  "Check attendance",
];

export function AboutHero() {
  return (
    <section
      aria-label="About SkoolMantra"
      className="relative w-full overflow-hidden bg-[#FFFFFF] pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20"
    >
      {/* Top-Right Bold Curved Deep Emerald Decorative Shape (matching reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -top-12 -right-16 h-[340px] w-[420px] rounded-bl-[240px] bg-gradient-to-br from-[#12805F] to-[#0B6148]"
      />
      {/* Subtle Bottom-Right Soft Surface Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F5F7F6]/70 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1260px] px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SIDE — Exact Reference Content */}
          <div className="lg:col-span-5">
            {/* Eyebrow Pill */}
            <span className="inline-block rounded-full bg-[#E3F3EC] px-3.5 py-1 font-sans text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0E6E52]">
              ABOUT US
            </span>

            {/* Main 2-Line Headline */}
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-bold leading-[1.06] tracking-[-0.03em]">
              <span className="block text-[#141918]">
                Indian schools deserve
              </span>
              <span className="block text-[#0E6E52]">better software.</span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="mt-4 max-w-[440px] font-sans text-[17px] sm:text-[18px] leading-relaxed text-[#4B5563]">
              So we&apos;re building it. In India, for how schools here really
              work.
            </p>

            {/* CTA Row */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/early-access"
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0F7657] px-7 font-sans text-[15px] font-semibold !text-white shadow-[0_6px_18px_rgba(15,118,87,0.24)] transition-colors hover:bg-[#0B5D44] whitespace-nowrap"
              >
                <span>Get Free Early Access</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="https://wa.me/919335619629"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-[15px] font-semibold text-[#0F7657] transition-colors hover:text-[#0B5D44] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#0F7657]" />
                <span>WhatsApp us</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Bottom 3 Trust Indicators with Vertical Dividers */}
            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2.5 border-t border-[#EDF1EF] pt-5 font-sans text-[12.5px] font-medium text-[#374151]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="h-4 w-4 text-[#0F7657]"
                  aria-hidden="true"
                />
                <span>School-First Approach</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline h-3.5 w-px bg-[#D1D5DB]"
              />
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-[#0F7657]" aria-hidden="true" />
                <span>Practical &amp; Easy to Use</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline h-3.5 w-px bg-[#D1D5DB]"
              />
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-4 w-4 text-[#0F7657]"
                  aria-hidden="true"
                />
                <span>Built for Indian Schools</span>
              </span>
            </div>
          </div>

          {/* RIGHT SIDE — Realistic Silver Laptop with SkoolMantra Dashboard */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-[660px]">
              {/* Laptop Lid / Bezel */}
              <div className="rounded-t-[18px] border-[7px] border-[#1A1D1C] bg-[#1A1D1C] shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
                {/* Screen Content */}
                <div className="grid grid-cols-12 overflow-hidden rounded-[10px] bg-[#F7F9F8] text-left">
                  {/* Dark Forest Green Sidebar */}
                  <aside className="col-span-3 flex flex-col bg-[#073528] text-white">
                    {/* White Logo Header inside Sidebar */}
                    <div className="flex items-center gap-1.5 bg-white px-2.5 py-2.5 border-b border-[#EAEAEA]">
                      <BrandMark className="h-3.5 w-3.5 shrink-0" />
                      <span className="font-heading text-[11.5px] font-bold tracking-tight text-[#141918] truncate">
                        SkoolMantra
                      </span>
                    </div>

                    {/* Sidebar Nav Links */}
                    <div className="flex-1 space-y-0.5 p-2">
                      {SIDEBAR_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={
                              item.active
                                ? "flex items-center gap-1.5 rounded-md bg-white/15 px-2 py-1.5 font-sans text-[10px] font-semibold text-white"
                                : "flex items-center gap-1.5 rounded-md px-2 py-1.5 font-sans text-[10px] text-[#B6CFC6]"
                            }
                          >
                            <Icon
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </aside>

                  {/* Main Dashboard Canvas */}
                  <div className="col-span-9 p-3 sm:p-4 space-y-3">
                    {/* Top Utility Row */}
                    <div className="flex items-center justify-end gap-2">
                      <Bell
                        className="h-3.5 w-3.5 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F7657] font-heading text-[10px] font-bold text-white">
                        P
                      </span>
                    </div>

                    {/* Greeting + Academic Year Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-heading text-[14px] sm:text-[15px] font-bold leading-tight text-[#141918]">
                          Good Morning!
                        </p>
                        <p className="font-sans text-[10px] text-[#6B7280]">
                          Delhi Public School
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 font-sans text-[9.5px] font-medium text-[#374151]">
                        <span>Academic Year 2026–27</span>
                        <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>

                    {/* 4 KPI Metric Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {KPI_CARDS.map((kpi) => {
                        const Icon = kpi.icon;
                        return (
                          <div
                            key={kpi.label}
                            className="rounded-xl border border-[#ECEFEF] bg-white p-2.5 shadow-2xs"
                          >
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full ${kpi.dotBg} ${kpi.dotText}`}
                            >
                              <Icon className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <p className="mt-2 font-heading text-[14px] sm:text-[15px] font-bold leading-none text-[#141918]">
                              {kpi.value}
                            </p>
                            <p className="mt-1 font-sans text-[9px] text-[#6B7280]">
                              {kpi.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Row: School Overview Area Chart + Today's Actions */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      {/* School Overview Chart */}
                      <div className="sm:col-span-7 rounded-xl border border-[#ECEFEF] bg-white p-3 shadow-2xs">
                        <p className="font-heading text-[11px] font-bold text-[#141918]">
                          School Overview
                        </p>
                        <svg
                          viewBox="0 0 220 72"
                          fill="none"
                          aria-hidden="true"
                          className="mt-2 h-[66px] w-full"
                        >
                          <defs>
                            <linearGradient
                              id="aboutHeroArea"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="72"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop
                                offset="0%"
                                stopColor="#0F7657"
                                stopOpacity="0.28"
                              />
                              <stop
                                offset="100%"
                                stopColor="#0F7657"
                                stopOpacity="0.02"
                              />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 58 C25 48, 40 34, 65 38 C90 42, 110 22, 138 26 C165 30, 185 16, 220 12 L220 72 L0 72 Z"
                            fill="url(#aboutHeroArea)"
                          />
                          <path
                            d="M0 58 C25 48, 40 34, 65 38 C90 42, 110 22, 138 26 C165 30, 185 16, 220 12"
                            stroke="#0F7657"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      {/* Today's Actions */}
                      <div className="sm:col-span-5 rounded-xl border border-[#ECEFEF] bg-white p-3 shadow-2xs">
                        <p className="font-heading text-[11px] font-bold text-[#141918]">
                          Today&apos;s Actions
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {TODAY_ACTIONS.map((action) => (
                            <li
                              key={action}
                              className="flex items-center gap-1.5 font-sans text-[9.5px] text-[#374151]"
                            >
                              <CheckCircle2
                                className="h-3 w-3 shrink-0 text-[#0F7657]"
                                aria-hidden="true"
                              />
                              <span className="truncate">{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Silver Metallic Laptop Base */}
              <div className="relative mx-auto h-3.5 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-[#E5E7EB] via-[#D1D5DB] to-[#9CA3AF] shadow-[0_14px_30px_rgba(0,0,0,0.16)]">
                <div className="mx-auto h-1.5 w-20 rounded-b-md bg-[#9CA3AF]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
