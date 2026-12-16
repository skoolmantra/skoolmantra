"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  ChevronDown,
  FileText,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LegalTabNav, type LegalTab } from "@/components/legal/LegalTabNav";

const TOC_ITEMS = [
  { id: "overview", num: "1", label: "Overview" },
  {
    id: "subscription-cancellation",
    num: "2",
    label: "Subscription Cancellation",
  },
  { id: "refund-eligibility", num: "3", label: "Refund Eligibility" },
  { id: "non-refundable-cases", num: "4", label: "Non-Refundable Cases" },
  { id: "how-to-request-a-refund", num: "5", label: "How to Request a Refund" },
  { id: "refund-processing", num: "6", label: "Refund Processing" },
  { id: "plan-downgrades", num: "7", label: "Plan Downgrades" },
  { id: "plan-upgrades", num: "8", label: "Plan Upgrades" },
  { id: "disputes", num: "9", label: "Disputes" },
  { id: "changes-to-this-policy", num: "10", label: "Changes to This Policy" },
];

export function RefundPolicyClient({
  onSelectTab,
}: {
  onSelectTab?: (tab: LegalTab) => void;
} = {}) {
  const [activeId, setActiveId] = useState<string>(TOC_ITEMS[0].id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0 }
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTocClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
      setActiveId(id);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Header */}
      <section className="w-full border-b border-[#E3F1EA] bg-gradient-to-b from-[#F2FAF6] via-[#F7FCF9] to-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBEAD9] bg-[#E8F7F0] px-4 py-1.5 font-sans text-[12px] font-semibold text-[#0E5A42]">
            <RotateCcw
              className="h-3.5 w-3.5 text-[#0F8A64]"
              aria-hidden="true"
            />
            Billing &amp; Policy
          </span>

          <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111816]">
            Refund &amp; Cancellation Policy
          </h1>

          <p className="mx-auto mt-3.5 max-w-[660px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
            This policy explains how subscription cancellations, refund
            requests, plan changes and payment-related concerns are handled for
            SkoolMantra School OS.
          </p>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DCECE4] bg-white px-4 py-1.5 font-sans text-[12.5px] font-medium text-[#374151] shadow-2xs">
            <FileText
              className="h-3.5 w-3.5 text-[#0F8A64]"
              aria-hidden="true"
            />
            <span>Last Updated: 17 December 2026</span>
          </p>

          <LegalTabNav activeTab="refund" onSelectTab={onSelectTab} />
        </div>
      </section>

      {/* Main Two-Column Legal Document */}
      <section className="w-full py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Mobile Collapsible Table of Contents */}
          <div className="mb-8 lg:hidden">
            <div className="overflow-hidden rounded-2xl border border-[#DCECE4] bg-[#F8FCF9]">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                aria-expanded={mobileTocOpen}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left font-heading text-[14px] font-bold text-[#111816] cursor-pointer"
              >
                <span>On This Page (10 Sections)</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-[#0F8A64] transition-transform duration-200",
                    mobileTocOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              {mobileTocOpen && (
                <nav
                  aria-label="Table of contents"
                  className="border-t border-[#E3F1EA] px-3 py-2.5"
                >
                  <ul className="space-y-1">
                    {TOC_ITEMS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => handleTocClick(e, item.id)}
                          className={cn(
                            "block rounded-lg px-3 py-1.5 font-sans text-[13px] transition-colors",
                            activeId === item.id
                              ? "bg-[#E8F7F0] font-semibold text-[#0F8A64]"
                              : "text-[#4B5563] hover:bg-white hover:text-[#111816]"
                          )}
                        >
                          {item.num}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-[#E3F1EA] bg-[#FAFDFB] p-5">
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#0E5A42]">
                  On This Page
                </p>
                <nav aria-label="Table of contents" className="mt-3">
                  <ul className="space-y-1">
                    {TOC_ITEMS.map((item) => {
                      const isActive = activeId === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => handleTocClick(e, item.id)}
                            className={cn(
                              "flex items-baseline gap-2 rounded-lg px-3 py-1.5 font-sans text-[13px] leading-snug transition-colors",
                              isActive
                                ? "bg-[#E8F7F0] font-semibold text-[#0F8A64]"
                                : "text-[#4B5563] hover:bg-white hover:text-[#111816]"
                            )}
                          >
                            <span className="w-5 shrink-0 text-[11.5px] font-semibold text-[#0F8A64]/80">
                              {item.num}.
                            </span>
                            <span>{item.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Right Reading Column */}
            <article className="lg:col-span-8 max-w-[760px] space-y-10 font-sans text-[15px] leading-[1.75] text-[#374151]">
              {/* 1. Overview */}
              <section
                id="overview"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  1. Overview
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra aims to provide transparent and fair
                    subscription and cancellation practices for educational
                    institutions using SkoolMantra School OS.
                  </p>
                  <p>
                    This Refund &amp; Cancellation Policy explains how
                    subscription cancellations, refund requests, plan changes
                    and payment-related concerns are handled.
                  </p>
                  <p>
                    The policy applies to subscriptions and paid services
                    provided by SkoolMantra, subject to the applicable
                    quotation, subscription agreement or service arrangement.
                  </p>
                </div>
              </section>

              {/* 2. Subscription Cancellation */}
              <section
                id="subscription-cancellation"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  2. Subscription Cancellation
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Educational institutions may request cancellation of their
                    SkoolMantra subscription by contacting our support team.
                  </p>
                  <p>The following conditions apply:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      Cancellation requests must be submitted by an authorised
                      school representative.
                    </li>
                    <li>
                      The request should include the registered school details
                      and subscription information.
                    </li>
                    <li>
                      Cancellation will be handled according to the applicable
                      subscription agreement.
                    </li>
                    <li>
                      Access to subscribed services may continue until the end
                      of the applicable paid period, unless otherwise agreed.
                    </li>
                    <li>
                      Cancellation does not automatically qualify the subscriber
                      for a refund.
                    </li>
                    <li>
                      Any outstanding payment obligations remain payable
                      according to the agreed terms.
                    </li>
                  </ul>
                  <p>
                    Schools should contact our team before the next renewal date
                    to discuss cancellation requirements.
                  </p>
                </div>
              </section>

              {/* 3. Refund Eligibility */}
              <section
                id="refund-eligibility"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  3. Refund Eligibility
                </h2>
                <p className="mt-3.5">
                  Refund requests are reviewed individually based on the
                  subscription agreement, payment details, service status and
                  circumstances of the request.
                </p>
                <p className="mt-2.5">
                  A refund may be considered in circumstances such as:
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.1 Duplicate Payments
                    </h3>
                    <p className="mt-1.5">
                      Where the same subscription or service payment has been
                      successfully charged more than once, the duplicate payment
                      may be eligible for a refund after verification.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.2 Incorrect Billing
                    </h3>
                    <p className="mt-1.5">
                      Where an incorrect amount has been charged due to a
                      verified billing error, the excess amount may be
                      considered for refund.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.3 Service-Related Issues
                    </h3>
                    <p className="mt-1.5">
                      Where a significant service issue prevents the subscriber
                      from accessing an agreed paid service, the matter may be
                      reviewed for an appropriate resolution, service credit or
                      refund.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.4 Other Exceptional Circumstances
                    </h3>
                    <p className="mt-1.5">
                      Other refund requests may be considered based on the
                      circumstances and the applicable subscription or service
                      agreement.
                    </p>
                  </div>
                </div>

                <p className="mt-4">
                  Approval of a refund is subject to verification and applicable
                  law. A refund is not automatic merely because a subscription
                  is cancelled.
                </p>
              </section>

              {/* 4. Non-Refundable Cases */}
              <section
                id="non-refundable-cases"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  4. Non-Refundable Cases
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Unless required by applicable law or expressly agreed in
                    writing, refunds may not be available for:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Services already delivered or completed.</li>
                    <li>
                      Setup, onboarding or implementation services already
                      performed.
                    </li>
                    <li>
                      Customisation or additional work already completed.
                    </li>
                    <li>Subscription periods already used.</li>
                    <li>
                      Unused features during an active subscription period.
                    </li>
                    <li>
                      Charges relating to third-party services or purchases that
                      cannot be recovered.
                    </li>
                    <li>
                      Promotional or discounted services where the offer
                      specifies non-refundable conditions.
                    </li>
                    <li>
                      Accounts suspended or terminated due to violations of the
                      Terms &amp; Conditions.
                    </li>
                  </ul>
                  <p>
                    Any non-refundable condition must be communicated clearly
                    before the relevant purchase or service commitment.
                  </p>
                </div>
              </section>

              {/* 5. How to Request a Refund */}
              <section
                id="how-to-request-a-refund"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  5. How to Request a Refund
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    To request a refund, the subscriber should email our support
                    team.
                  </p>
                  <div className="rounded-xl border border-[#DCECE4] bg-[#F7FCF9] px-4 py-3.5 text-[14px]">
                    <p>
                      <strong>Email:</strong>{" "}
                      <a
                        href="mailto:hello@skoolmantra.com"
                        className="font-semibold text-[#0F8A64] hover:underline"
                      >
                        hello@skoolmantra.com
                      </a>
                    </p>
                    <p className="mt-1">
                      <strong>Subject:</strong> Refund Request &ndash;
                      SkoolMantra
                    </p>
                  </div>
                  <p>Please include:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>School or Institution Name</li>
                    <li>Registered Email Address</li>
                    <li>Contact Person&apos;s Name</li>
                    <li>Subscription or Service Name</li>
                    <li>Transaction ID or Payment Reference</li>
                    <li>Payment Date</li>
                    <li>Amount Paid</li>
                    <li>Reason for Refund Request</li>
                  </ul>
                  <p>
                    Our team will review the information and may request
                    additional details or supporting documents where necessary.
                  </p>
                </div>
              </section>

              {/* 6. Refund Processing */}
              <section
                id="refund-processing"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  6. Refund Processing
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>Once a refund request has been reviewed and approved:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      The subscriber will be informed about the refund decision.
                    </li>
                    <li>
                      The refund will be processed through an appropriate
                      payment method, subject to the original transaction and
                      payment provider&apos;s capabilities.
                    </li>
                    <li>
                      The time taken for the amount to appear in the
                      subscriber&apos;s account may depend on the payment
                      provider and banking institution.
                    </li>
                    <li>
                      Any applicable payment-provider or banking procedures will
                      be followed.
                    </li>
                    <li>
                      SkoolMantra will communicate relevant refund processing
                      information to the subscriber.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 7. Plan Downgrades */}
              <section
                id="plan-downgrades"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  7. Plan Downgrades
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Subscribers may request a change to a lower subscription
                    plan, subject to the available plans and applicable service
                    agreement.
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      Downgrade requests must be submitted by an authorised
                      representative.
                    </li>
                    <li>
                      Changes may become effective according to the agreed
                      billing cycle or service arrangement.
                    </li>
                    <li>
                      Certain features or usage limits may change after the
                      downgrade.
                    </li>
                    <li>
                      Any impact on existing data, services or modules will be
                      communicated where applicable.
                    </li>
                    <li>
                      A downgrade does not automatically qualify the subscriber
                      for a refund of previously paid amounts.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 8. Plan Upgrades */}
              <section
                id="plan-upgrades"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  8. Plan Upgrades
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Subscribers may request an upgrade to a higher subscription
                    plan or additional services.
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Upgrade requests are subject to plan availability.</li>
                    <li>Additional charges may apply.</li>
                    <li>
                      Pricing and payment requirements will be communicated
                      before the upgrade.
                    </li>
                    <li>
                      Upgraded services will be activated after the applicable
                      approval and payment requirements are completed.
                    </li>
                    <li>
                      Any applicable billing adjustment will follow the agreed
                      subscription terms.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 9. Disputes */}
              <section
                id="disputes"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  9. Disputes
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    If a subscriber disagrees with a refund decision or has a
                    payment-related concern, they may contact our support team.
                  </p>
                  <p>
                    We will review the matter and make reasonable efforts to
                    resolve it.
                  </p>
                  <p>
                    For unresolved disputes, the applicable dispute resolution
                    provisions in the SkoolMantra Terms &amp; Conditions will
                    apply.
                  </p>
                </div>
              </section>

              {/* 10. Changes to This Policy */}
              <section id="changes-to-this-policy" className="scroll-mt-28">
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  10. Changes to This Policy
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra may update this Refund &amp; Cancellation Policy
                    from time to time to reflect changes in services,
                    subscription arrangements, business practices or applicable
                    legal requirements.
                  </p>
                  <p>
                    Updated versions will be published on our website with a
                    revised &ldquo;Last Updated&rdquo; date.
                  </p>
                  <p>
                    Subscribers are encouraged to review this policy
                    periodically.
                  </p>
                </div>
              </section>

              {/* Contact Us Section */}
              <section className="mt-12 rounded-[24px] border border-[#CBEAD9] bg-gradient-to-br from-[#F2FAF6] via-white to-[#ECF8F2] p-7 sm:p-9 shadow-[0_12px_32px_rgba(0,42,32,0.06)]">
                <h2 className="font-heading text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#111816]">
                  Need Help With a Refund or Cancellation?
                </h2>
                <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                  For questions about subscriptions, cancellations, refunds or
                  payments, contact our team. We will be happy to assist you.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl border border-[#DCECE4] bg-white px-4 py-3">
                    <Building2
                      className="h-4.5 w-4.5 shrink-0 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        Company
                      </p>
                      <p className="text-[14px] font-semibold text-[#111816]">
                        SkoolMantra
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#DCECE4] bg-white px-4 py-3">
                    <Layers
                      className="h-4.5 w-4.5 shrink-0 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        Product
                      </p>
                      <p className="text-[14px] font-semibold text-[#111816]">
                        SkoolMantra School OS
                      </p>
                    </div>
                  </div>

                  <a
                    href="mailto:hello@skoolmantra.com"
                    className="flex items-center gap-3 rounded-xl border border-[#DCECE4] bg-white px-4 py-3 transition-colors hover:border-[#0F8A64]"
                  >
                    <Mail
                      className="h-4.5 w-4.5 shrink-0 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        Email
                      </p>
                      <p className="text-[14px] font-semibold text-[#0F8A64]">
                        hello@skoolmantra.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919335619629"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-[#DCECE4] bg-white px-4 py-3 transition-colors hover:border-[#0F8A64]"
                  >
                    <MessageCircle
                      className="h-4.5 w-4.5 shrink-0 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        Phone / WhatsApp
                      </p>
                      <p className="text-[14px] font-semibold text-[#0F8A64]">
                        +91 93356 19629
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-[#DCECE4] bg-white px-4 py-3 sm:col-span-2">
                    <MapPin
                      className="h-4.5 w-4.5 shrink-0 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        Location
                      </p>
                      <p className="text-[14px] font-semibold text-[#111816]">
                        India
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
