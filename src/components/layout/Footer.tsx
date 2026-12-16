"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  ChevronDown,
  Cloud,
  Cpu,
  Headphones,
  Layers,
  LifeBuoy,
  Scale,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FOOTER_CONFIG, type FooterColumn } from "@/config/footer";
import { cn } from "@/lib/utils";

function BrandMark({
  className,
  stroke = "#16C784",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke={stroke}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ColumnIcon({ icon }: { icon: FooterColumn["icon"] }) {
  const cls = "h-3.5 w-3.5 text-[#16C784]";
  switch (icon) {
    case "company":
      return <Building2 className={cls} aria-hidden="true" />;
    case "software":
      return <Cpu className={cls} aria-hidden="true" />;
    case "resources":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "support":
      return <LifeBuoy className={cls} aria-hidden="true" />;
    case "legal":
      return <Scale className={cls} aria-hidden="true" />;
  }
}

function BenefitIcon({
  icon,
}: {
  icon: "layers" | "shield" | "cloud" | "headset";
}) {
  const cls = "h-5 w-5 text-[#16C784]";
  switch (icon) {
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={cls} aria-hidden="true" />;
    case "headset":
      return <Headphones className={cls} aria-hidden="true" />;
  }
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-4 w-4">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-4 w-4">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-3.5 w-3.5">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-4 w-4">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-4 w-4">
          <path d="M12.031 2C6.504 2 2.008 6.494 2.006 12.02c0 1.766.462 3.49 1.339 5.008L2 22l5.1-1.336a9.98 9.98 0 0 0 4.927 1.258h.004c5.525 0 10.022-4.494 10.024-10.02A9.96 9.96 0 0 0 19.12 4.828 9.95 9.95 0 0 0 12.031 2zm0 18.234h-.003a8.31 8.31 0 0 1-4.236-1.159l-.304-.18-3.026.793.808-2.949-.198-.315a8.29 8.29 0 0 1-1.275-4.405c.002-4.588 3.736-8.32 8.327-8.32 2.223.001 4.313.867 5.884 2.44a8.27 8.27 0 0 1 2.437 5.884c-.002 4.59-3.736 8.321-8.324 8.321zm4.565-6.231c-.25-.125-1.48-.73-1.71-.813-.229-.084-.396-.126-.563.125-.167.25-.646.813-.792.98-.146.167-.292.188-.542.063-.25-.125-1.057-.39-2.012-1.242-.744-.664-1.246-1.483-1.392-1.734-.146-.25-.016-.386.11-.51.112-.112.25-.292.375-.438.125-.146.167-.25.25-.417.084-.167.042-.313-.02-.438-.063-.125-.563-1.356-.771-1.857-.203-.488-.41-.422-.563-.43l-.48-.008a.92.92 0 0 0-.667.313c-.23.25-.876.855-.876 2.086s.897 2.42 1.022 2.587c.125.167 1.764 2.694 4.274 3.778.597.258 1.063.412 1.426.527.599.19 1.145.163 1.576.099.481-.072 1.48-.605 1.689-1.19.208-.584.208-1.084.146-1.189-.063-.104-.23-.167-.48-.292z" />
        </svg>
      );
    default:
      return null;
  }
}

function GooglePlayBadge() {
  return (
    <div
      title="Available soon on Google Play"
      className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-white backdrop-blur-sm transition-colors hover:border-[#16C784]/40 hover:bg-white/[0.1]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current text-[#16C784]">
        <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
      </svg>
      <div className="flex flex-col text-left leading-none">
        <span className="text-[8.5px] uppercase tracking-wider text-[#B8C8C1]">
          Coming soon on
        </span>
        <span className="mt-0.5 text-[12px] font-semibold text-white whitespace-nowrap">
          Google Play
        </span>
      </div>
    </div>
  );
}

function AppStoreBadge() {
  return (
    <div
      title="Available soon on App Store"
      className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-white backdrop-blur-sm transition-colors hover:border-[#16C784]/40 hover:bg-white/[0.1]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current text-white">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.114 1.85-1 2.97 1.07.08 2.15-.53 2.82-1.34z" />
      </svg>
      <div className="flex flex-col text-left leading-none">
        <span className="text-[8.5px] uppercase tracking-wider text-[#B8C8C1]">
          Coming soon on
        </span>
        <span className="mt-0.5 text-[12px] font-semibold text-white whitespace-nowrap">
          App Store
        </span>
      </div>
    </div>
  );
}

export function Footer() {
  const { brand, socials, experience, columns, benefits, corporate } =
    FOOTER_CONFIG;
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>(
    {}
  );

  const toggleAccordion = (title: string) => {
    setOpenAccordions((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <footer className="relative w-full mt-auto overflow-hidden bg-gradient-to-b from-[#032B22] to-[#002A20] text-white">
      {/* Decorative Emerald Wave & Bottom-Right Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -bottom-28 -right-28 h-[380px] w-[380px] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(22,199,132,0.4) 0%, rgba(0,42,32,0) 70%)",
          }}
        />
        <svg
          viewBox="0 0 1200 320"
          fill="none"
          preserveAspectRatio="none"
          className="absolute bottom-16 right-0 h-[220px] w-[80%] opacity-[0.045]"
        >
          <path
            d="M0 240C240 160 440 290 720 190C940 110 1080 40 1200 70V320H0V240Z"
            fill="url(#footerWave)"
          />
          <defs>
            <linearGradient
              id="footerWave"
              x1="0"
              y1="160"
              x2="1200"
              y2="160"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#16C784" stopOpacity="0" />
              <stop offset="1" stopColor="#16C784" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Footer Content */}
      <Container
        size="2xl"
        className="relative z-10 pt-14 sm:pt-16 lg:pt-20 pb-10 sm:pb-12"
      >
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-9 xl:gap-12">
          {/* Column 1 — Brand + Socials + Experience SkoolMantra */}
          <div className="w-full lg:w-[272px] xl:w-[292px] shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16C784]"
              aria-label="SkoolMantra Home"
            >
              <BrandMark className="h-6 w-6" stroke="#16C784" />
              <span className="font-heading text-[24px] font-bold tracking-[-0.02em] text-white">
                {brand.name}
              </span>
            </Link>

            <p className="mt-4 font-sans text-[13.5px] leading-relaxed text-[#B8C8C1]">
              {brand.tagline}
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#B8C8C1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16C784]/60 hover:bg-[#16C784]/15 hover:text-[#16C784]"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* 4 Equal-Width Columns — Company, Software & Products, Legal, Experience SkoolMantra */}
          <nav
            aria-label="Footer navigation"
            className="hidden sm:grid w-full flex-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 lg:divide-x lg:divide-white/[0.08]"
          >
            {columns.map((column, idx) => (
              <div
                key={column.title}
                className={cn(
                  "flex flex-col min-w-0",
                  idx === 0 && "lg:pr-6 xl:pr-7",
                  idx > 0 && "lg:px-6 xl:px-7",
                  "sm:pr-6"
                )}
              >
                <div className="flex items-center gap-2.5 pb-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#16C784]/15 border border-[#16C784]/25">
                    <ColumnIcon icon={column.icon} />
                  </span>
                  <h3 className="font-sans text-[13.5px] font-semibold tracking-tight !text-white whitespace-nowrap">
                    {column.title}
                  </h3>
                </div>
                <ul className="flex flex-col space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block font-sans text-[13px] leading-relaxed text-[#B8C8C1] transition-colors duration-150 hover:text-[#16C784]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* 4th Column: Experience SkoolMantra */}
            <div className="flex flex-col min-w-0 lg:pl-6 xl:pl-7">
              <div className="flex items-center gap-2.5 pb-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#16C784]/15 border border-[#16C784]/25">
                  <Smartphone
                    className="h-3.5 w-3.5 text-[#16C784]"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-sans text-[13.5px] font-semibold tracking-tight !text-white whitespace-nowrap">
                  {experience.heading}
                </h3>
              </div>
              <p className="font-sans text-[12.5px] leading-relaxed text-[#B8C8C1]">
                {experience.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <GooglePlayBadge />
                <AppStoreBadge />
              </div>
            </div>
          </nav>

          {/* Mobile Collapsible Accordions + Experience SkoolMantra */}
          <div className="w-full sm:hidden space-y-6">
            <nav
              aria-label="Footer navigation mobile"
              className="w-full divide-y divide-white/10 border-y border-white/10"
            >
              {columns.map((column) => {
                const isOpen = !!openAccordions[column.title];
                return (
                  <div key={column.title}>
                    <button
                      type="button"
                      onClick={() => toggleAccordion(column.title)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16C784]/15 border border-[#16C784]/25">
                          <ColumnIcon icon={column.icon} />
                        </span>
                        <span className="font-sans text-[14px] font-semibold text-white">
                          {column.title}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-[#B8C5C0] transition-transform duration-200",
                          isOpen && "rotate-180 text-[#16C784]"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <ul className="flex flex-col space-y-2.5 pb-4 pl-9">
                        {column.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className="font-sans text-[13.5px] text-[#B8C8C1] transition-colors hover:text-[#16C784]"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </nav>

            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#16C784]/15 border border-[#16C784]/25">
                  <Smartphone
                    className="h-3.5 w-3.5 text-[#16C784]"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-sans text-[14px] font-semibold !text-white">
                  {experience.heading}
                </h3>
              </div>
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-[#B8C8C1]">
                {experience.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <GooglePlayBadge />
                <AppStoreBadge />
              </div>
            </div>
          </div>
        </div>

        {/* Trust & Benefits Strip */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#16C784]/25 bg-[#16C784]/10">
                  <BenefitIcon icon={item.icon} />
                </span>
                <div>
                  <h4 className="font-heading text-[14.5px] font-semibold !text-white">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 font-sans text-[12.5px] leading-snug text-[#B8C8C1]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Contrasting Light Bottom Copyright & AI Search Bar */}
      <div
        id="footer-bottom-bar"
        className="relative z-10 w-full px-0 sm:px-4 md:px-6"
      >
        <div className="mx-auto max-w-[1440px] rounded-t-[28px] sm:rounded-t-[36px] bg-[#F8FAF9] text-[#002A20] shadow-[0_-8px_30px_rgba(0,0,0,0.18)]">
          <Container
            size="2xl"
            className="py-5 sm:py-6 flex flex-col lg:flex-row items-center justify-between gap-4"
          >
            {/* Left: Copyright */}
            <div className="font-sans text-[12.5px] font-medium text-[#1D3B32] text-center lg:text-left">
              {corporate.copyright}
            </div>

            {/* Right: Email + Made in India */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-3 gap-y-1 font-sans text-[12.5px] text-[#1D3B32]">
              <a
                href={`mailto:${corporate.officialEmail}`}
                className="font-semibold text-[#002A20] transition-colors hover:text-[#16C784]"
              >
                {corporate.officialEmail}
              </a>
              <span className="hidden sm:inline text-[#9BB0A8]" aria-hidden="true">
                •
              </span>
              <span className="font-medium text-[#002A20]">
                {corporate.brandStatement}
              </span>
            </div>
          </Container>
        </div>
      </div>
    </footer>
  );
}
