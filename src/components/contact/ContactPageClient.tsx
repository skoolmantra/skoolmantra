"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Copy,
  Headphones,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { FOOTER_CONFIG } from "@/config/footer";

/**
 * Configurable contact endpoints — update phone, live chat, and social URLs
 * in FOOTER_CONFIG / here once final production handles are confirmed.
 */
const SOCIAL_STYLES: Record<string, { bg: string; color: string }> = {
  Instagram: { bg: "bg-[#FDF2F6]", color: "text-[#E1306C]" },
  Facebook: { bg: "bg-[#EEF4FF]", color: "text-[#1877F2]" },
  LinkedIn: { bg: "bg-[#EDF5FB]", color: "text-[#0A66C2]" },
  YouTube: { bg: "bg-[#FEF2F2]", color: "text-[#FF0000]" },
  X: { bg: "bg-[#F3F4F6]", color: "text-[#111827]" },
};

const SOCIAL_ORDER = ["Instagram", "Facebook", "LinkedIn", "YouTube", "X"] as const;

const CONTACT_CONFIG = {
  email: "hello@skoolmantra.com",
  phoneHref: "tel:+919335619629",
  liveChatHref: "https://wa.me/919335619629",
  socials: SOCIAL_ORDER.map((name) => {
    const existing = FOOTER_CONFIG.socials.find((s) => s.name === name);
    return {
      name,
      href: existing?.href ?? null,
      bg: SOCIAL_STYLES[name].bg,
      color: SOCIAL_STYLES[name].color,
    };
  }),
};

function SocialGlyph({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-5 w-5">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-5 w-5">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-5 w-5">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-4 w-4">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    default:
      return null;
  }
}

export function ContactPageClient() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="w-full bg-white overflow-x-clip">
      {/* 1. Hero — Real People. Real Conversations. Real Support. */}
      <section className="relative w-full bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#D8F2CE] px-3.5 py-1 font-sans text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#144B37]">
                WE&apos;RE HERE FOR YOU
              </span>

              <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816]">
                <span className="block">Real People. Real</span>
                <span className="block">Conversations.</span>
                <span className="inline-block text-[#0B4E3B] relative">
                  Real{" "}
                  <span className="relative inline-block">
                    Support.
                    {/* Curved emerald underline beneath Support. */}
                    <svg
                      viewBox="0 0 180 12"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 w-full h-3"
                    >
                      <path
                        d="M3 8.5C50 2.5 130 2.5 177 8.5"
                        stroke="#26A679"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="mt-6 max-w-[460px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
                Have a question? Need help? Or simply want to talk to us?
                We&apos;re always happy to listen.
              </p>

              {/* Soft Green Callout Box */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#E9F6EA] px-4 py-3.5 max-w-[480px]">
                <Headphones
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4E3B]"
                  aria-hidden="true"
                />
                <p className="font-sans text-[13.5px] font-semibold leading-snug text-[#14352A]">
                  No annoying bots. No endless waiting. Just a real person who
                  understands your concerns.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0B4E3B] px-6 font-sans text-[14.5px] font-semibold !text-white shadow-xs transition-colors hover:bg-[#083B2C]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Us</span>
                </a>

                <a
                  href={CONTACT_CONFIG.liveChatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#0B4E3B] bg-white px-6 font-sans text-[14.5px] font-semibold text-[#0B4E3B] transition-colors hover:bg-[#EBF6F1]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat</span>
                </a>
              </div>
            </div>

            {/* Right Support Specialist Photo */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[500px]">
                {/* Soft Organic Mint Backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[40px] bg-[#DFF4E9]/70 -rotate-2"
                />
                {/* Playful 3-dash Spark Accent */}
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-2 z-20 h-9 w-9 text-[#26A679]"
                >
                  <path
                    d="M12 6L18 14M4 18L13 20M8 30L16 27"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[28px] border border-[#E5EAE8] bg-[#F5F9F7] shadow-[0_18px_44px_rgba(0,42,32,0.08)]">
                  <Image
                    src="/images/contact-support-agent.jpg"
                    alt="SkoolMantra support specialist ready to help"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. We'd Love to Hear From You + Three Contact Cards */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 md:px-8">
          {/* Section 2 Header */}
          <div className="mx-auto max-w-[680px] text-center">
            <span className="inline-block rounded-full bg-[#E3F5DF] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#144B37]">
              GET IN TOUCH
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111816]">
              We&apos;d Love to Hear From You.
            </h2>
            <p className="mt-2.5 font-sans text-[15px] sm:text-[15.5px] leading-relaxed text-[#4B5563]">
              Whether you&apos;re exploring SkoolMantra, already using our
              platform, or simply have something on your mind — we&apos;re here
              to help.
            </p>
          </div>

          {/* Section 3: Unified 3-Column Contact Card */}
          <div className="mt-10 rounded-[24px] border border-[#E8ECEA] bg-white shadow-[0_10px_36px_rgba(0,42,32,0.05)]">
            <div className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-y-0 md:divide-x divide-[#EFEFEF]">
              {/* Card 1: Give Us a Call */}
              <div className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F6EF] text-[#0B4E3B]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-[20px] font-bold text-[#111816]">
                    Give Us a Call
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                    Sometimes, a conversation is all it takes. Talk to a real
                    person who listens and understands.
                  </p>
                </div>
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="mt-6 inline-flex items-center gap-1.5 font-sans text-[14.5px] font-semibold text-[#0B4E3B] transition-colors hover:text-[#26A679]"
                >
                  <span>Call Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Card 2: Chat With Us */}
              <div className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F6EF] text-[#0B4E3B]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-[20px] font-bold text-[#111816]">
                    Chat With Us
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                    Need a quick conversation? Connect with our team through
                    live chat.
                  </p>
                </div>
                <a
                  href={CONTACT_CONFIG.liveChatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 font-sans text-[14.5px] font-semibold text-[#0B4E3B] transition-colors hover:text-[#26A679]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Card 3: Drop Us an Email */}
              <div className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F6EF] text-[#0B4E3B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-[20px] font-bold text-[#111816]">
                    Drop Us an Email
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                    Have something to share? Write to us and we&apos;ll be glad
                    to hear from you.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="font-sans text-[14.5px] font-semibold text-[#0B4E3B] hover:text-[#26A679] transition-colors"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title={copied ? "Copied!" : "Copy email"}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#5F6368] transition-colors hover:bg-[#E8F6EF] hover:text-[#0B4E3B] cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#26A679]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Follow SkoolMantra — Social Media */}
      <section className="relative w-full bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 text-center">
          <span className="inline-block rounded-full bg-[#E3F5DF] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#144B37]">
            STAY CONNECTED
          </span>

          <div className="mt-3 flex items-center justify-center gap-2">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111816]">
              Follow SkoolMantra.
            </h2>
            <svg
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="h-6 w-6 -mt-4 text-[#26A679]"
            >
              <path
                d="M6 12L12 6M10 18L19 14M13 24L22 23"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mx-auto mt-2.5 max-w-[520px] font-sans text-[15px] leading-relaxed text-[#4B5563]">
            Stay connected with us for updates, insights, ideas and everything
            happening in the world of smarter school management.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            {CONTACT_CONFIG.socials.map((s) =>
              s.href ? (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow SkoolMantra on ${s.name}`}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-black/[0.04] ${s.bg} ${s.color} shadow-2xs transition-transform duration-150 hover:-translate-y-0.5`}
                >
                  <SocialGlyph name={s.name} />
                </a>
              ) : (
                <span
                  key={s.name}
                  aria-label={`${s.name} (coming soon)`}
                  title={`${s.name} — profile link pending`}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-black/[0.04] ${s.bg} ${s.color} opacity-60 shadow-2xs`}
                >
                  <SocialGlyph name={s.name} />
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA — You're Never Just Another Customer. */}
      <section className="w-full bg-white pt-4 pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-[1150px] px-4 sm:px-6 md:px-8">
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#0B5A45] via-[#0A4A39] to-[#083D2F] px-7 py-8 sm:px-12 sm:py-10 text-white shadow-[0_16px_44px_rgba(0,42,32,0.16)]">
            <div className="relative z-10 mx-auto max-w-[680px] text-center">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] !text-white">
                You&apos;re Never Just Another Customer.
              </h2>

              <p className="mx-auto mt-2 max-w-[560px] font-sans text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#D0E6DD]">
                Your questions matter. Your time matters. And we&apos;re here
                to make things easier for you.
              </p>

              <div className="mt-5 flex justify-center">
                <span className="inline-block rounded-xl bg-[#C8F3B8] px-5 py-2.5 font-sans text-[13.5px] sm:text-[14px] font-bold text-[#0A3D2E]">
                  Whenever you need us, we&apos;re just a call away.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
