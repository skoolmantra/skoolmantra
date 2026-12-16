import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex flex-1 w-full items-center bg-white py-20 sm:py-28"
    >
      <Container size="2xl">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#000000] text-white">
            <span className="font-heading text-2xl font-bold tracking-tight">
              S
            </span>
          </div>

          <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            Error 404
          </p>

          <h1
            id="not-found-heading"
            className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.03em] text-[#1D1D1F]"
          >
            Page not found.
          </h1>

          <p className="mt-4 font-sans text-base sm:text-lg text-[#59595E] leading-relaxed">
            The page you are looking for doesn&apos;t exist or hasn&apos;t been
            published yet.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <Link
              href="/"
              style={{ color: "#FFFFFF" }}
              className="group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0F766E] px-8 font-sans text-[14px] font-semibold !text-white transition-colors hover:bg-[#115E59]"
            >
              <span>Go to Homepage</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/modules"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-neutral-300 bg-white px-8 font-sans text-[14px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
            >
              Explore Modules
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
