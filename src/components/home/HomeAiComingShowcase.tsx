import React from "react";
import {
  ArrowUp,
  BarChart3,
  Bookmark,
  ChevronDown,
  FileSpreadsheet,
  MessageSquare,
  Sparkles,
  User,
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
        stroke="#269B83"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SIDEBAR_ITEMS = [
  { label: "Ask AI", icon: MessageSquare, active: true },
  { label: "Saved Answers", icon: Bookmark, active: false },
  { label: "School Insights", icon: BarChart3, active: false },
  { label: "Reports", icon: FileSpreadsheet, active: false },
];

const LEFT_HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Instant Answers",
    subtitle: "Plain-language school queries",
  },
  {
    icon: BarChart3,
    title: "Real-time Insights",
    subtitle: "Live campus-wide visibility",
  },
];

const RIGHT_HIGHLIGHTS = [
  {
    icon: FileSpreadsheet,
    title: "Get Reports in Seconds",
    subtitle: "Clean Excel & PDF exports",
  },
  {
    icon: Sparkles,
    title: "Take Action Automatically",
    subtitle: "Smart drafts with staff approval",
  },
];

export function HomeAiComingShowcase() {
  return (
    <section
      aria-label="SkoolMantra AI — The Next Big Thing is Coming"
      className="relative w-full overflow-x-clip bg-[#FFFFFF] py-16 sm:py-22 lg:py-28"
    >
      {/* Subtle Brand-Colored Ambient Glow Behind Interface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(38,155,131,0.22) 0%, rgba(232,245,241,0.5) 45%, rgba(255,255,255,0) 75%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-[5%]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4EAE2] bg-[#E8F5F1] px-4 py-1.5 font-sans text-[13px] font-semibold text-[#176D5D]">
            <Sparkles
              className="h-3.5 w-3.5 text-[#269B83]"
              aria-hidden="true"
            />
            <span>SkoolMantra AI</span>
          </div>

          <h2 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.03em] text-[#202124]">
            The Next Big Thing is{" "}
            <span className="text-[#269B83]">Coming.</span>
          </h2>

          <p className="mt-4 font-sans text-[17px] sm:text-[19px] leading-relaxed text-[#5F6368]">
            Just ask. Get instant answers for your entire school.
          </p>
        </div>

        {/* Central AI Interface + Surrounding Floating Feature Highlights */}
        <div className="relative mx-auto mt-12 sm:mt-16 max-w-[1120px]">
          <div className="relative flex flex-col items-center lg:px-28 xl:px-36">
            {/* Desktop Floating Left Cards */}
            <div className="hidden lg:flex flex-col gap-6 absolute left-0 top-1/2 -translate-y-1/2 z-20 w-[215px]">
              {LEFT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E5EAE8] bg-white/95 p-4 shadow-[0_12px_32px_rgba(0,42,32,0.08)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8F5F1] text-[#176D5D]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-[14.5px] font-bold leading-snug text-[#202124]">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-[12px] text-[#5F6368]">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Desktop Floating Right Cards */}
            <div className="hidden lg:flex flex-col gap-6 absolute right-0 top-1/2 -translate-y-1/2 z-20 w-[215px]">
              {RIGHT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E5EAE8] bg-white/95 p-4 shadow-[0_12px_32px_rgba(0,42,32,0.08)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8F5F1] text-[#176D5D]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-[14.5px] font-bold leading-snug text-[#202124]">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-[12px] text-[#5F6368]">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Central Promotional AI Interface Frame */}
            <div
              role="region"
              aria-label="SkoolMantra AI Interface Preview"
              className="w-full max-w-[820px] overflow-hidden rounded-[28px] border border-[#DCE8E3] bg-white shadow-[0_24px_70px_rgba(0,42,32,0.11)]"
            >
              {/* Interface Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#EAEAEA] bg-[#FAFAFB] px-4 sm:px-6 py-3.5">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-5 w-5 shrink-0" />
                  <span className="font-heading text-[16px] font-bold tracking-[-0.015em] text-[#202124]">
                    SkoolMantra AI
                  </span>
                  <span className="hidden sm:inline-flex rounded-full bg-[#E8F5F1] px-2.5 py-0.5 font-sans text-[10.5px] font-semibold text-[#176D5D]">
                    Preview
                  </span>
                </div>

                {/* School Selector */}
                <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-1.5 font-sans text-[12.5px] font-medium text-[#202124]">
                  <span className="h-2 w-2 rounded-full bg-[#269B83]" />
                  <span>Greenwood Public School</span>
                  <ChevronDown
                    className="h-3.5 w-3.5 text-[#5F6368]"
                    aria-hidden="true"
                  />
                </div>

                {/* User Profile Icon */}
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE8E3] bg-[#E8F5F1] text-[#176D5D]"
                >
                  <User className="h-4 w-4" />
                </div>
              </div>

              {/* Interface Body: Sidebar + Main Chat Area */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px] sm:min-h-[420px]">
                {/* Sidebar Navigation */}
                <aside className="hidden md:flex md:col-span-3 flex-col justify-between border-r border-[#EAEAEA] bg-[#F8FAF9] p-4">
                  <div className="space-y-1.5">
                    {SIDEBAR_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={
                            item.active
                              ? "flex items-center gap-2.5 rounded-xl bg-[#E8F5F1] px-3 py-2.5 font-sans text-[13px] font-semibold text-[#176D5D]"
                              : "flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-sans text-[13px] font-medium text-[#5F6368]"
                          }
                        >
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-[#E5EAE8] bg-white p-3">
                    <p className="font-sans text-[11px] font-semibold text-[#202124]">
                      Academic Session
                    </p>
                    <p className="mt-0.5 font-sans text-[11px] text-[#5F6368]">
                      2026–27 · Active
                    </p>
                  </div>
                </aside>

                {/* Main Chat Area */}
                <div className="md:col-span-9 flex flex-col justify-between bg-white p-5 sm:p-7">
                  <div className="space-y-5">
                    {/* User Prompt Bubble */}
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#032B22] px-4 py-3 font-sans text-[14.5px] font-medium text-white shadow-xs">
                        What is today&apos;s attendance?
                      </div>
                    </div>

                    {/* AI Response */}
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8F5F1]">
                        <BrandMark className="h-4 w-4" />
                      </div>

                      <div className="w-full max-w-[460px] space-y-3.5">
                        <p className="font-sans text-[15px] font-medium text-[#202124]">
                          Today&apos;s attendance is{" "}
                          <span className="font-semibold text-[#176D5D]">
                            98.4%
                          </span>
                          .
                        </p>

                        {/* Attendance Information Card */}
                        <div className="grid grid-cols-3 gap-2.5 rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-4">
                          <div className="rounded-xl bg-white p-3 border border-[#EAEAEA]">
                            <p className="font-sans text-[11.5px] font-medium text-[#5F6368]">
                              Present
                            </p>
                            <p className="mt-1 font-heading text-[20px] sm:text-[22px] font-bold text-[#202124]">
                              1,248
                            </p>
                          </div>
                          <div className="rounded-xl bg-white p-3 border border-[#EAEAEA]">
                            <p className="font-sans text-[11.5px] font-medium text-[#5F6368]">
                              Absent
                            </p>
                            <p className="mt-1 font-heading text-[20px] sm:text-[22px] font-bold text-[#202124]">
                              20
                            </p>
                          </div>
                          <div className="rounded-xl bg-white p-3 border border-[#D4EAE2]">
                            <p className="font-sans text-[11.5px] font-medium text-[#176D5D]">
                              Attendance
                            </p>
                            <p className="mt-1 font-heading text-[20px] sm:text-[22px] font-bold text-[#269B83]">
                              98.4%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Static Chat Input Preview */}
                  <div className="mt-8 pt-4 border-t border-[#EFEFEF]">
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-between gap-3 rounded-full border border-[#DCE8E3] bg-[#FAFAFB] pl-5 pr-2 py-2"
                    >
                      <span className="font-sans text-[14px] text-[#86868B] truncate">
                        Ask anything about your school...
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#269B83] text-white">
                        <ArrowUp className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tablet & Mobile Compact Feature Cards (< lg) */}
            <div className="mt-6 grid w-full max-w-[820px] grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              {[...LEFT_HIGHLIGHTS, ...RIGHT_HIGHLIGHTS].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-2xl border border-[#E5EAE8] bg-white p-4 shadow-[0_6px_20px_rgba(0,42,32,0.04)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F5F1] text-[#176D5D]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-[15px] font-bold text-[#202124]">
                        {item.title}
                      </p>
                      <p className="font-sans text-[12.5px] text-[#5F6368]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
