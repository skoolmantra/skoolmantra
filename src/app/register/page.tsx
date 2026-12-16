import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign Up | SkoolMantra School OS",
  description:
    "Get started with SkoolMantra School OS through our Free Early Access onboarding programme.",
};

export default function RegisterPage() {
  return (
    <section className="w-full bg-gradient-to-b from-[#F4FBF7] to-white py-20 lg:py-28">
      <div className="mx-auto max-w-[560px] px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          School Onboarding
        </span>

        <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111816]">
          Get Started with SkoolMantra
        </h1>

        <p className="mt-3.5 font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
          New school onboarding is currently open through our Free Early Access
          programme. Share your school details and our team will set up your
          School OS workspace for you.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/early-access"
            style={{ color: "#FFFFFF" }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-7 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_24px_rgba(15,138,100,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#0B6E4F]"
          >
            <span>Request Free Early Access</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/demo"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0F8A64]/60 bg-[#E8F6F0]/75 px-6 font-sans text-[15px] font-semibold text-[#0B4E3B] transition-colors hover:bg-[#DFF3EA]"
          >
            <Play className="h-4 w-4 text-[#0F8A64]" aria-hidden="true" />
            <span>See Live Demo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
