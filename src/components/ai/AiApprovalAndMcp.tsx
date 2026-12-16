import React from "react";
import { ShieldCheck, Lock, UserCheck, FileText, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";

const PRIVACY_PILLARS = [
  {
    icon: <UserCheck className="h-5 w-5 text-[#3E897E]" aria-hidden="true" />,
    title: "You approve every change",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-[#3E897E]" aria-hidden="true" />,
    title: "Role-based access",
  },
  {
    icon: <Lock className="h-5 w-5 text-[#3E897E]" aria-hidden="true" />,
    title: "Never used for training",
  },
  {
    icon: <FileText className="h-5 w-5 text-[#3E897E]" aria-hidden="true" />,
    title: "Every action logged",
  },
];

export function AiApprovalAndMcp() {
  return (
    <>
      {/* Section 2: Ask. Approve. Done. (#ffffff) */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-[#EFEFEF]">
        <Container size="2xl">
          <h2 className="text-center font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Ask. Approve. Done.
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1: Ask. */}
            <div className="rounded-[24px] border border-[#E5E7EB] bg-[#FAFAFB] p-6 sm:p-7">
              <div className="rounded-2xl bg-[#1D1D1F] px-4 py-3 font-sans text-[13.5px] text-white">
                &ldquo;Remind all Class 8 parents with pending fees.&rdquo;
              </div>
              <h3 className="mt-6 font-heading text-2xl font-bold text-[#1D1D1F]">
                Ask.
              </h3>
              <p className="mt-1 font-sans text-[14.5px] text-[#59595E]">
                In plain words.
              </p>
            </div>

            {/* Step 2: Approve. */}
            <div className="rounded-[24px] border border-[#E5E7EB] bg-[#FAFAFB] p-6 sm:p-7">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
                <p className="font-sans text-[13.5px] font-semibold text-[#1D1D1F]">
                  Send reminder to 22 parents?
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="rounded-full border border-[#E5E7EB] px-3.5 py-1 font-sans text-xs font-medium text-[#59595E]">
                    Cancel
                  </span>
                  <span className="rounded-full bg-[#3E897E] px-3.5 py-1 font-sans text-xs font-medium text-white">
                    Approve
                  </span>
                </div>
              </div>
              <h3 className="mt-6 font-heading text-2xl font-bold text-[#1D1D1F]">
                Approve.
              </h3>
              <p className="mt-1 font-sans text-[14.5px] text-[#59595E]">
                Nothing happens without you.
              </p>
            </div>

            {/* Step 3: Done. */}
            <div className="rounded-[24px] border border-[#E5E7EB] bg-[#FAFAFB] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#D1EAE5] bg-[#E6F4F1] px-4 py-3.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3E897E] text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-sans text-[13.5px] font-medium text-[#1D1D1F]">
                  22 reminders sent · Just now
                </span>
              </div>
              <h3 className="mt-6 font-heading text-2xl font-bold text-[#1D1D1F]">
                Done.
              </h3>
              <p className="mt-1 font-sans text-[14.5px] text-[#59595E]">
                In seconds. On record.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: MCP Integration (#f5f5f7) */}
      <section className="w-full bg-[#F5F5F7] border-y border-[#E5E5EA] py-16 sm:py-20 lg:py-24">
        <Container size="2xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-sans text-[13px] font-semibold text-[#3E897E]">
              AI Connect
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F]">
              Use SkoolMantra in Claude and ChatGPT.
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Card: Claude */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-xs">
              <div className="space-y-4">
                <div className="ml-auto w-fit rounded-2xl bg-[#F5F5F7] px-4 py-2.5 font-sans text-[13.5px] text-[#1D1D1F]">
                  Who is absent in Class 6-B today?
                </div>
                <span className="inline-flex rounded-full bg-[#E6F4F1] px-3 py-1 font-sans text-[11.5px] font-medium text-[#2F7A6F]">
                  Used SkoolMantra · Attendance
                </span>
                <p className="font-sans text-[14px] leading-relaxed text-[#1D1D1F]">
                  3 students are absent today: Aarav, Meera and Kabir. Shall I
                  notify their parents?
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-[#EFEFEF] bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-xs text-[#86868B]">
                <span>Reply to Claude…</span>
                <span className="font-medium text-[#59595E]">Claude</span>
              </div>
            </div>

            {/* Right Card: ChatGPT */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-xs">
              <div className="space-y-4">
                <div className="ml-auto w-fit rounded-2xl bg-[#F5F5F7] px-4 py-2.5 font-sans text-[13.5px] text-[#1D1D1F]">
                  Pending fees in Class 8?
                </div>
                <p className="font-sans text-[14px] leading-relaxed text-[#1D1D1F]">
                  Class 8 has ₹3,82,000 pending across 22 students. Want me to
                  send reminders?
                </p>
                <span className="inline-flex rounded-full bg-[#F5F5F7] px-3 py-1 font-sans text-[11.5px] font-medium text-[#59595E]">
                  SkoolMantra MCP · live school data
                </span>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-[#EFEFEF] bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-xs text-[#86868B]">
                <span>Ask anything</span>
                <span className="font-medium text-[#59595E]">ChatGPT</span>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center font-sans text-[14px] font-medium text-[#59595E]">
            One secure MCP connection. Same permissions. Your approval.
          </p>
        </Container>
      </section>

      {/* Section 4: Privacy & Security Pillars (#ffffff) */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <Container size="2xl">
          <h2 className="text-center font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Your data. <span className="text-[#86868B]">Only yours.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRIVACY_PILLARS.map((p) => (
              <div
                key={p.title}
                className="flex flex-col items-center text-center rounded-[22px] border border-[#E5E7EB] bg-[#FAFAFB] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F4F1]">
                  {p.icon}
                </div>
                <h3 className="mt-4 font-heading text-[17px] font-bold text-[#1D1D1F]">
                  {p.title}
                </h3>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
