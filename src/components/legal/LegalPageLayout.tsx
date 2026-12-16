import React from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

export interface LegalSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  currentPath: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSectionItem[];
}

const LEGAL_NAV = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & conditions", href: "/terms-and-conditions" },
  { label: "Refund policy", href: "/refund-policy" },
  { label: "Security", href: "/data-security" },
];

export function LegalPageLayout({
  currentPath,
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  return (
    <div className="w-full bg-white">
      {/* Header Band */}
      <section className="w-full bg-[#F5F5F7] border-b border-[#E5E5EA] py-12 sm:py-16">
        <Container size="2xl">
          <div className="max-w-3xl">
            <p className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#3E897E]">
              {eyebrow}
            </p>
            <h1 className="mt-2.5 font-heading text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
              {title}
            </h1>
            <p className="mt-3 font-sans text-base sm:text-[17px] leading-relaxed text-[#59595E]">
              {subtitle}
            </p>
            <p className="mt-4 font-mono text-xs text-[#6E6E73]">
              Status: Draft for legal review · {lastUpdated}
            </p>
          </div>

          {/* Legal Cross-Links */}
          <nav
            aria-label="Legal documents"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {LEGAL_NAV.map((item) => {
              const active = item.href === currentPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-1.5 font-sans text-[13px] font-medium transition-colors",
                    active
                      ? "bg-[#1D1D1F] text-white"
                      : "border border-[#E5E5EA] bg-white text-[#59595E] hover:text-[#1D1D1F]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </Container>
      </section>

      {/* Body with Sticky TOC + Reading Column */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <Container size="2xl">
          <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-14">
            {/* Left Sticky Table of Contents */}
            <aside className="w-full lg:w-[240px] shrink-0 lg:sticky lg:top-24">
              <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
                On this page
              </p>
              <ul className="mt-3 space-y-2 border-l border-[#EFEFEF] pl-3.5">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block font-sans text-[13px] leading-snug text-[#59595E] hover:text-[#3E897E] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Right Editorial Content */}
            <div className="flex-1 max-w-[760px] space-y-10">
              {/* Mandatory Draft Legal Notice */}
              <div
                role="note"
                className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:p-5"
              >
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <div className="font-sans text-[13.5px] leading-relaxed text-amber-950">
                  <strong className="font-semibold">
                    Draft Policy — Not Legally Finalized:
                  </strong>{" "}
                  This page is a structured draft for SkoolMantra. All
                  bracketed items (e.g., legal entity, registered address,
                  jurisdiction, and commercial terms) require formal business
                  confirmation and legal review before publication.
                </div>
              </div>

              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 space-y-3.5"
                >
                  <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-[15px] leading-[1.7] text-[#424245]"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="list-disc pl-5 space-y-2 font-sans text-[15px] leading-[1.65] text-[#424245]">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
