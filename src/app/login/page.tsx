import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign In | SkoolMantra School OS",
  description:
    "Sign in to your SkoolMantra School OS portal or request free Early Access for your school.",
};

export default function LoginPage() {
  return (
    <section className="w-full bg-gradient-to-b from-[#F4FBF7] to-white py-20 lg:py-28">
      <div className="mx-auto max-w-[540px] px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F6EE] px-4 py-1.5 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          School Portal Access
        </span>

        <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111816]">
          Sign In to SkoolMantra
        </h1>

        <p className="mt-3.5 font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
          School portal sign-in is provided directly to onboarded schools once
          their campus workspace is activated. If your school is not yet
          onboarded, request free Early Access below.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/early-access"
            style={{ color: "#FFFFFF" }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-7 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_24px_rgba(15,138,100,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#0B6E4F]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Request Early Access</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#DCE4E1] bg-white px-6 font-sans text-[15px] font-medium text-[#202124] transition-colors hover:bg-[#F5FBF8] hover:text-[#0F8A64]"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
