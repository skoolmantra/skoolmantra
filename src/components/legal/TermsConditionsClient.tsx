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
  Scale,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LegalTabNav, type LegalTab } from "@/components/legal/LegalTabNav";

const TOC_ITEMS = [
  { id: "introduction", num: "1", label: "Introduction" },
  { id: "nature-of-the-platform", num: "2", label: "Nature of the Platform" },
  { id: "definitions", num: "3", label: "Definitions" },
  { id: "eligibility", num: "4", label: "Eligibility" },
  {
    id: "account-registration-and-access",
    num: "5",
    label: "Account Registration & Access",
  },
  {
    id: "subscription-plans-and-payments",
    num: "6",
    label: "Subscription Plans & Payments",
  },
  { id: "acceptable-use-policy", num: "7", label: "Acceptable Use Policy" },
  {
    id: "data-ownership-and-licensing",
    num: "8",
    label: "Data Ownership & Licensing",
  },
  { id: "intellectual-property", num: "9", label: "Intellectual Property" },
  {
    id: "service-availability-and-modifications",
    num: "10",
    label: "Service Availability & Modifications",
  },
  { id: "termination", num: "11", label: "Termination" },
  { id: "limitation-of-liability", num: "12", label: "Limitation of Liability" },
  {
    id: "disclaimer-of-warranties",
    num: "13",
    label: "Disclaimer of Warranties",
  },
  { id: "indemnification", num: "14", label: "Indemnification" },
  {
    id: "governing-law-and-jurisdiction",
    num: "15",
    label: "Governing Law & Jurisdiction",
  },
  { id: "changes-to-terms", num: "16", label: "Changes to Terms" },
];

export function TermsConditionsClient({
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
            <Scale className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            Legal &amp; Terms
          </span>

          <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111816]">
            Terms &amp; Conditions
          </h1>

          <p className="mx-auto mt-3.5 max-w-[660px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
            These Terms &amp; Conditions govern access to and use of
            SkoolMantra&apos;s website, School OS platform and related services.
          </p>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DCECE4] bg-white px-4 py-1.5 font-sans text-[12.5px] font-medium text-[#374151] shadow-2xs">
            <FileText className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            <span>Last Updated: 17 December 2026</span>
          </p>

          <LegalTabNav activeTab="terms" onSelectTab={onSelectTab} />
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
                <span>On This Page (16 Sections)</span>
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
              {/* 1. Introduction */}
              <section
                id="introduction"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  1. Introduction
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>Welcome to SkoolMantra.</p>
                  <p>
                    These Terms &amp; Conditions govern access to and use of
                    SkoolMantra&apos;s website, School OS platform and related
                    services.
                  </p>
                  <p>
                    SkoolMantra provides school management software and digital
                    tools designed to help educational institutions manage their
                    academic, administrative, financial and operational
                    activities.
                  </p>
                  <p>
                    By accessing or using our website, platform or services, you
                    agree to comply with these Terms &amp; Conditions.
                  </p>
                  <p>
                    If you do not agree with these terms, please do not use the
                    relevant services.
                  </p>
                  <p>
                    References to &ldquo;SkoolMantra&rdquo;, &ldquo;we&rdquo;,
                    &ldquo;us&rdquo; or &ldquo;our&rdquo; mean the entity
                    operating the SkoolMantra services.
                  </p>
                </div>
              </section>

              {/* 2. Nature of the Platform */}
              <section
                id="nature-of-the-platform"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  2. Nature of the Platform
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra School OS is a school management platform
                    intended for educational institutions and their authorised
                    users.
                  </p>
                  <p>
                    Depending on the subscription, configuration and modules
                    made available to an institution, the platform may include:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Student Information Management</li>
                    <li>Admissions and Lead Management</li>
                    <li>Academics and Timetable Management</li>
                    <li>Fees and Finance Management</li>
                    <li>Examination and Assessment Management</li>
                    <li>Staff and Human Resource Management</li>
                    <li>Attendance Management</li>
                    <li>Communication and Engagement</li>
                    <li>Library and Inventory Management</li>
                    <li>Transport and Hostel Management</li>
                    <li>Reports and Analytics</li>
                    <li>Other school administration and management tools</li>
                  </ul>
                  <p>
                    The platform is intended to support school operations and
                    does not replace the school&apos;s responsibility for its
                    own administrative, academic, financial or statutory
                    decisions.
                  </p>
                  <p>
                    Access to institutional data is controlled through user
                    accounts, roles and permissions configured for the
                    respective school.
                  </p>
                </div>
              </section>

              {/* 3. Definitions */}
              <section
                id="definitions"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  3. Definitions
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>For these Terms &amp; Conditions:</p>
                  <ul className="list-disc space-y-2 pl-6">
                    <li>
                      <strong>Platform:</strong> SkoolMantra&apos;s website,
                      School OS software, mobile applications where available,
                      and associated services.
                    </li>
                    <li>
                      <strong>School OS:</strong> The school management software
                      provided under the SkoolMantra brand.
                    </li>
                    <li>
                      <strong>User:</strong> Any individual accessing or using
                      the platform.
                    </li>
                    <li>
                      <strong>Subscriber:</strong> An educational institution or
                      authorised organisation using paid or otherwise agreed
                      services.
                    </li>
                    <li>
                      <strong>School / Institution:</strong> An educational
                      institution registered or authorised to use the platform.
                    </li>
                    <li>
                      <strong>Tenant:</strong> An institution using a separately
                      configured school environment within the platform.
                    </li>
                    <li>
                      <strong>Administrator:</strong> An authorised person
                      responsible for managing the institution&apos;s platform
                      account.
                    </li>
                    <li>
                      <strong>Staff:</strong> Teachers, employees and other
                      authorised school personnel.
                    </li>
                    <li>
                      <strong>Student / Parent:</strong> Students, parents or
                      guardians authorised to access relevant school services.
                    </li>
                    <li>
                      <strong>Content:</strong> Information, documents, records,
                      photographs and other materials uploaded, submitted or
                      generated through the platform.
                    </li>
                    <li>
                      <strong>Subscription:</strong> A paid or agreed service
                      arrangement under which an institution receives access to
                      selected platform features.
                    </li>
                    <li>
                      <strong>We / Us / Our:</strong> SkoolMantra and the entity
                      legally responsible for operating the services.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 4. Eligibility */}
              <section
                id="eligibility"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  4. Eligibility
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    The platform is primarily intended for educational
                    institutions and their authorised representatives.
                  </p>
                  <p>
                    School administrators and persons entering into subscription
                    agreements must be legally capable of accepting these Terms
                    &amp; Conditions and must be at least 18 years old.
                  </p>
                  <p>
                    Teachers, staff, students, parents and guardians may access
                    the platform through accounts authorised by their respective
                    educational institution.
                  </p>
                  <p>
                    Schools are responsible for ensuring that their users are
                    appropriately authorised to access the services.
                  </p>
                </div>
              </section>

              {/* 5. Account Registration & Access */}
              <section
                id="account-registration-and-access"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  5. Account Registration &amp; Access
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Educational institutions and authorised users may be
                    required to provide accurate and complete information when
                    creating or accessing accounts.
                  </p>
                  <p>Users agree to:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Provide accurate registration information.</li>
                    <li>
                      Maintain the confidentiality of their login credentials.
                    </li>
                    <li>
                      Avoid sharing credentials with unauthorised individuals.
                    </li>
                    <li>
                      Notify the relevant school administrator or SkoolMantra of
                      suspected unauthorised account access.
                    </li>
                    <li>
                      Use the platform only within their assigned roles and
                      permissions.
                    </li>
                  </ul>
                  <p>
                    Schools are responsible for managing user accounts,
                    assigning appropriate permissions and removing access when a
                    user is no longer authorised.
                  </p>
                  <p>
                    SkoolMantra may restrict or suspend access where necessary
                    to protect the platform, users or institutional information.
                  </p>
                </div>
              </section>

              {/* 6. Subscription Plans & Payments */}
              <section
                id="subscription-plans-and-payments"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  6. Subscription Plans &amp; Payments
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra may offer different subscription plans,
                    packages, setup services and additional services to
                    educational institutions.
                  </p>
                  <p>
                    The applicable pricing, subscription period, included
                    modules, student limits, setup charges and other commercial
                    conditions will be communicated through the relevant pricing
                    information, quotation, proposal or service agreement.
                  </p>
                  <p>Unless otherwise specified:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      Payments must be made according to the agreed payment
                      schedule.
                    </li>
                    <li>
                      Applicable taxes and statutory charges may be additional.
                    </li>
                    <li>
                      Subscription renewals and payment obligations will follow
                      the agreed subscription terms.
                    </li>
                    <li>Additional services may attract separate charges.</li>
                    <li>
                      Failed or overdue payments may result in service
                      restrictions or suspension after appropriate notice.
                    </li>
                  </ul>
                  <p>
                    SkoolMantra reserves the right to revise its pricing and
                    subscription offerings. Any changes affecting an existing
                    subscriber will be communicated in accordance with the
                    applicable agreement and law.
                  </p>
                  <p>
                    Payment methods and payment service providers will depend on
                    the options made available at the time of payment.
                  </p>
                </div>
              </section>

              {/* 7. Acceptable Use Policy */}
              <section
                id="acceptable-use-policy"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  7. Acceptable Use Policy
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>Users must use the platform lawfully and responsibly.</p>
                  <p>Users must not:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      Upload false, misleading, fraudulent or unlawful
                      information.
                    </li>
                    <li>
                      Use the platform for illegal or unauthorised purposes.
                    </li>
                    <li>Violate the intellectual property rights of others.</li>
                    <li>
                      Attempt to access accounts, systems or institutional data
                      without permission.
                    </li>
                    <li>Attempt to bypass security or access controls.</li>
                    <li>Upload viruses, malware or malicious code.</li>
                    <li>
                      Scrape, extract or collect platform information through
                      unauthorised means.
                    </li>
                    <li>Share login credentials with unauthorised persons.</li>
                    <li>
                      Disrupt, damage or interfere with platform operations.
                    </li>
                    <li>
                      Use the platform to harass, threaten or harm other
                      individuals.
                    </li>
                    <li>Misuse student, parent or employee information.</li>
                  </ul>
                  <p>
                    SkoolMantra may investigate suspected misuse and take
                    appropriate action, including restricting or suspending
                    access.
                  </p>
                </div>
              </section>

              {/* 8. Data Ownership & Licensing */}
              <section
                id="data-ownership-and-licensing"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  8. Data Ownership &amp; Licensing
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Educational institutions retain ownership of the information
                    and records they provide to or manage through the platform,
                    subject to applicable third-party rights and legal
                    requirements.
                  </p>
                  <p>This may include:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Student information and academic records.</li>
                    <li>Attendance and examination information.</li>
                    <li>Parent and guardian details.</li>
                    <li>Financial and administrative records.</li>
                    <li>Documents and other institutional materials.</li>
                  </ul>
                  <p>
                    By using the platform, the institution authorises
                    SkoolMantra and its relevant service providers to host,
                    store, process and transmit such information as reasonably
                    necessary to provide, maintain and support the services.
                  </p>
                  <p>
                    This permission is limited to the purposes of providing the
                    agreed services and meeting applicable legal obligations.
                  </p>
                  <p>Schools remain responsible for:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      The accuracy and legality of information they upload.
                    </li>
                    <li>Obtaining necessary permissions and consents.</li>
                    <li>Managing access to student and staff information.</li>
                    <li>Ensuring appropriate use of institutional records.</li>
                  </ul>
                  <p>
                    SkoolMantra does not claim ownership of school records or
                    user-generated institutional content merely because such
                    information is stored on the platform.
                  </p>
                </div>
              </section>

              {/* 9. Intellectual Property */}
              <section
                id="intellectual-property"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  9. Intellectual Property
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    The SkoolMantra brand, website content, logos, visual
                    designs, documentation and other materials owned by
                    SkoolMantra are protected by applicable intellectual
                    property laws.
                  </p>
                  <p>
                    The underlying School OS software may include technology,
                    software components and materials owned by SkoolMantra or
                    licensed from third-party providers.
                  </p>
                  <p>
                    All such software and materials remain subject to the
                    applicable ownership and licensing rights.
                  </p>
                  <p>
                    Users and subscribers receive only the limited right to
                    access and use the platform for its intended purposes under
                    the applicable subscription or service agreement.
                  </p>
                  <p>Without appropriate written permission, users must not:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Copy or reproduce protected platform materials.</li>
                    <li>Reverse-engineer or attempt to extract source code.</li>
                    <li>Modify or redistribute software.</li>
                    <li>
                      Resell or commercially exploit platform access without
                      authorisation.
                    </li>
                    <li>Remove proprietary notices or branding.</li>
                    <li>
                      Misuse SkoolMantra trademarks or intellectual property.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 10. Service Availability & Modifications */}
              <section
                id="service-availability-and-modifications"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  10. Service Availability &amp; Modifications
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra aims to provide reliable access to its platform.
                  </p>
                  <p>
                    However, uninterrupted or error-free availability cannot be
                    guaranteed.
                  </p>
                  <p>Service availability may be affected by:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Scheduled maintenance.</li>
                    <li>Software updates.</li>
                    <li>Infrastructure or network issues.</li>
                    <li>Third-party service interruptions.</li>
                    <li>Security incidents.</li>
                    <li>Events beyond reasonable operational control.</li>
                  </ul>
                  <p>
                    We may update, improve, modify or discontinue particular
                    features when necessary.
                  </p>
                  <p>
                    Where reasonably possible, material service changes or
                    planned maintenance will be communicated to affected
                    subscribers.
                  </p>
                </div>
              </section>

              {/* 11. Termination */}
              <section
                id="termination"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  11. Termination
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Access to the platform may be suspended or terminated in
                    circumstances including:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Violation of these Terms &amp; Conditions.</li>
                    <li>Unauthorised use or security misuse.</li>
                    <li>Fraudulent activity.</li>
                    <li>Non-payment of applicable subscription charges.</li>
                    <li>Closure or discontinuation of the relevant service.</li>
                    <li>Legal or regulatory requirements.</li>
                  </ul>
                  <p>
                    Subscribers may request cancellation according to their
                    applicable subscription or service agreement.
                  </p>
                  <p>Upon termination, user access may be disabled.</p>
                  <p>
                    The handling, retention, export or deletion of institutional
                    data will be subject to the applicable agreement, Privacy
                    Policy and legal requirements.
                  </p>
                  <p>
                    Termination does not remove payment obligations or other
                    liabilities that arose before termination.
                  </p>
                </div>
              </section>

              {/* 12. Limitation of Liability */}
              <section
                id="limitation-of-liability"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  12. Limitation of Liability
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    To the extent permitted by applicable law, SkoolMantra shall
                    not be liable for indirect, incidental, special or
                    consequential losses arising from the use or inability to
                    use the platform.
                  </p>
                  <p>
                    This may include loss of profits, business interruption or
                    loss of anticipated savings.
                  </p>
                  <p>
                    Nothing in these Terms excludes liability that cannot
                    legally be excluded or limited under applicable law.
                  </p>
                  <p>
                    Any applicable liability limitations will be interpreted in
                    accordance with the governing law and the relevant service
                    agreement.
                  </p>
                </div>
              </section>

              {/* 13. Disclaimer of Warranties */}
              <section
                id="disclaimer-of-warranties"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  13. Disclaimer of Warranties
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    The platform is provided on an &ldquo;as available&rdquo;
                    basis, subject to the applicable service agreement.
                  </p>
                  <p>
                    While we make reasonable efforts to maintain platform
                    functionality and reliability, we do not guarantee that:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      The platform will always be available without
                      interruption.
                    </li>
                    <li>Every feature will be free from errors.</li>
                    <li>
                      The platform will meet every institution&apos;s specific
                      requirements.
                    </li>
                    <li>
                      All information entered by users will be accurate or
                      complete.
                    </li>
                    <li>
                      External integrations or third-party services will remain
                      continuously available.
                    </li>
                  </ul>
                  <p>
                    Schools remain responsible for reviewing and verifying their
                    own academic, administrative, financial and statutory
                    records.
                  </p>
                </div>
              </section>

              {/* 14. Indemnification */}
              <section
                id="indemnification"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  14. Indemnification
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    To the extent permitted by applicable law, users and
                    subscribing institutions agree to be responsible for claims,
                    losses and liabilities arising from:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Their unlawful use of the platform.</li>
                    <li>Their violation of these Terms &amp; Conditions.</li>
                    <li>Their infringement of third-party rights.</li>
                    <li>
                      Unauthorised information or content submitted by them.
                    </li>
                    <li>
                      Their failure to obtain necessary permissions or
                      authorisations.
                    </li>
                  </ul>
                  <p>
                    Any indemnification obligations will be subject to
                    applicable law and the relevant service agreement.
                  </p>
                </div>
              </section>

              {/* 15. Governing Law & Jurisdiction */}
              <section
                id="governing-law-and-jurisdiction"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  15. Governing Law &amp; Jurisdiction
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    These Terms &amp; Conditions shall be governed by the laws
                    of India.
                  </p>
                  <p>
                    Any dispute arising out of or relating to these Terms &amp;
                    Conditions or the use of SkoolMantra services shall be
                    subject to the jurisdiction of the competent courts in
                    India, subject to applicable law and any valid contractual
                    agreement between the parties.
                  </p>
                </div>
              </section>

              {/* 16. Changes to Terms */}
              <section id="changes-to-terms" className="scroll-mt-28">
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  16. Changes to Terms
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra may update or modify these Terms &amp;
                    Conditions from time to time to reflect changes in its
                    services, operations, technology or applicable legal
                    requirements.
                  </p>
                  <p>
                    Updated terms will be published on the website with a
                    revised &ldquo;Last Updated&rdquo; date.
                  </p>
                  <p>
                    Users and subscribers are encouraged to review these Terms
                    periodically.
                  </p>
                  <p>
                    Where required by applicable law or contractual obligations,
                    material changes will be communicated to affected users or
                    institutions.
                  </p>
                  <p>
                    Continued use of the services after revised terms become
                    effective will be subject to applicable law and any required
                    acceptance process.
                  </p>
                </div>
              </section>

              {/* Contact Us Section */}
              <section className="mt-12 rounded-[24px] border border-[#CBEAD9] bg-gradient-to-br from-[#F2FAF6] via-white to-[#ECF8F2] p-7 sm:p-9 shadow-[0_12px_32px_rgba(0,42,32,0.06)]">
                <h2 className="font-heading text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#111816]">
                  Questions About Our Terms? We&apos;re Here to Help.
                </h2>
                <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                  For questions about these Terms &amp; Conditions,
                  subscriptions, platform access or services, please contact our
                  team.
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
