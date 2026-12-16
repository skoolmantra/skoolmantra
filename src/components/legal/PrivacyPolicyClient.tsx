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
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LegalTabNav, type LegalTab } from "@/components/legal/LegalTabNav";

const TOC_ITEMS = [
  { id: "introduction", num: "1", label: "Introduction" },
  { id: "about-the-platform", num: "2", label: "About the Platform" },
  { id: "information-we-collect", num: "3", label: "Information We Collect" },
  {
    id: "how-we-use-your-information",
    num: "4",
    label: "How We Use Your Information",
  },
  {
    id: "information-sharing-and-disclosure",
    num: "5",
    label: "Information Sharing and Disclosure",
  },
  { id: "data-security", num: "6", label: "Data Security" },
  {
    id: "cookies-and-tracking-technologies",
    num: "7",
    label: "Cookies and Tracking Technologies",
  },
  { id: "third-party-services", num: "8", label: "Third-Party Services" },
  {
    id: "mobile-application-permissions",
    num: "9",
    label: "Mobile Application Permissions",
  },
  { id: "data-retention", num: "10", label: "Data Retention" },
  { id: "your-rights", num: "11", label: "Your Rights" },
  { id: "childrens-privacy", num: "12", label: "Children's Privacy" },
  {
    id: "changes-to-this-privacy-policy",
    num: "13",
    label: "Changes to This Privacy Policy",
  },
];

export function PrivacyPolicyClient({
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
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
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
            <ShieldCheck className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            Legal &amp; Privacy
          </span>

          <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111816]">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-3.5 max-w-[660px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
            This Privacy Policy explains how SkoolMantra collects, uses, stores,
            processes and protects information across SkoolMantra School OS.
          </p>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DCECE4] bg-white px-4 py-1.5 font-sans text-[12.5px] font-medium text-[#374151] shadow-2xs">
            <FileText className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            <span>Last Updated: 17 December 2026</span>
          </p>

          <LegalTabNav activeTab="privacy" onSelectTab={onSelectTab} />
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
                <span>On This Page (13 Sections)</span>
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
                  <p>
                    SkoolMantra (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
                    &ldquo;us&rdquo;) is committed to protecting the privacy and
                    personal information of schools, students, parents,
                    teachers, employees and other users of our platform.
                  </p>
                  <p>
                    This Privacy Policy explains how we collect, use, store,
                    process and protect information when you access or use
                    SkoolMantra services.
                  </p>
                  <p>
                    Our platform provides school management and administrative
                    tools to help educational institutions manage their
                    academic, financial, operational and communication
                    activities.
                  </p>
                  <p>
                    By accessing or using our services, you acknowledge that you
                    have read this Privacy Policy.
                  </p>
                </div>
              </section>

              {/* 2. About the Platform */}
              <section
                id="about-the-platform"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  2. About the Platform
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra provides a school management platform (School
                    OS) designed for educational institutions.
                  </p>
                  <p>
                    Depending on the services enabled by a school, the platform
                    may support:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Student information management</li>
                    <li>Admissions and enquiries</li>
                    <li>Academic and examination management</li>
                    <li>Fees and financial records</li>
                    <li>Staff and HR management</li>
                    <li>Attendance management</li>
                    <li>Communication and notifications</li>
                    <li>Transport and campus operations</li>
                    <li>Reports and administrative records</li>
                  </ul>
                  <p>
                    Schools manage access to the platform and determine which
                    authorised users can access relevant information according
                    to their roles and permissions.
                  </p>
                </div>
              </section>

              {/* 3. Information We Collect */}
              <section
                id="information-we-collect"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  3. Information We Collect
                </h2>
                <p className="mt-3.5">
                  We may collect the following categories of information
                  depending on how the platform is used.
                </p>

                <div className="mt-5 space-y-5">
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.1 Personal Information
                    </h3>
                    <ul className="mt-2 list-disc space-y-1.5 pl-6">
                      <li>Name, email address and mobile number</li>
                      <li>Login credentials and account information</li>
                      <li>User role and institutional affiliation</li>
                      <li>Profile details and contact information</li>
                      <li>Parent or guardian information</li>
                      <li>Support requests and communications</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.2 Student and Academic Information
                    </h3>
                    <p className="mt-2">
                      When provided by an authorised educational institution,
                      information may include:
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-6">
                      <li>Student names and admission details</li>
                      <li>Class, section and academic records</li>
                      <li>Attendance information</li>
                      <li>Examination results and report cards</li>
                      <li>Parent or guardian details</li>
                      <li>Certificates and uploaded documents</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.3 Financial and Administrative Information
                    </h3>
                    <p className="mt-2">
                      Depending on the modules used, information may include:
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-6">
                      <li>Fee records and payment status</li>
                      <li>Transaction references and payment history</li>
                      <li>Staff and payroll records</li>
                      <li>Admission and enquiry information</li>
                      <li>School administrative documents</li>
                    </ul>
                    <p className="mt-2.5">
                      Payment card details and other sensitive payment
                      information may be processed by the relevant payment
                      service provider rather than stored directly by
                      SkoolMantra, depending on the payment integration used.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.4 Automatically Collected Information
                    </h3>
                    <p className="mt-2">
                      When users access our services, certain technical
                      information may be collected, including:
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-6">
                      <li>Browser and device information</li>
                      <li>Operating system</li>
                      <li>IP address</li>
                      <li>Login and access timestamps</li>
                      <li>Usage information and platform interactions</li>
                      <li>Session and authentication information</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      3.5 Uploaded Information
                    </h3>
                    <p className="mt-2">
                      Authorised users may upload photographs, documents,
                      certificates and other files necessary for school
                      operations.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. How We Use Your Information */}
              <section
                id="how-we-use-your-information"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  4. How We Use Your Information
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>We use collected information for purposes including:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>
                      Providing and maintaining our school management services
                    </li>
                    <li>Creating and managing user accounts</li>
                    <li>Authenticating users and managing permissions</li>
                    <li>Managing student and academic records</li>
                    <li>Supporting fee and financial management</li>
                    <li>Managing attendance and examinations</li>
                    <li>
                      Facilitating communication between schools, parents and
                      students
                    </li>
                    <li>Sending relevant service notifications</li>
                    <li>Providing technical support</li>
                    <li>Improving platform performance and usability</li>
                    <li>Maintaining platform security</li>
                    <li>Detecting unauthorised access and misuse</li>
                    <li>Meeting applicable legal and regulatory requirements</li>
                  </ul>
                  <p>
                    We use information only for legitimate service-related
                    purposes and other purposes permitted by applicable law.
                  </p>
                </div>
              </section>

              {/* 5. Information Sharing and Disclosure */}
              <section
                id="information-sharing-and-disclosure"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  5. Information Sharing and Disclosure
                </h2>
                <p className="mt-3.5">
                  SkoolMantra does not sell or rent personal information to
                  third parties.
                </p>
                <p className="mt-2.5">
                  Information may be shared in the following circumstances:
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      5.1 With Educational Institutions
                    </h3>
                    <p className="mt-1.5">
                      Information may be accessible to authorised school
                      administrators, teachers, employees and other users
                      according to their assigned roles and permissions.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      5.2 With Service Providers
                    </h3>
                    <p className="mt-1.5">
                      We may use third-party providers for services such as
                      hosting, infrastructure, communication, payment processing
                      and technical support. Such providers may process relevant
                      information to deliver their services.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      5.3 Legal Requirements
                    </h3>
                    <p className="mt-1.5">
                      We may disclose information when required by applicable
                      law, court orders, government authorities or lawful
                      requests.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      5.4 Business Transfers
                    </h3>
                    <p className="mt-1.5">
                      Information may be transferred as part of a merger,
                      acquisition, restructuring or transfer of business,
                      subject to applicable legal requirements.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-[#111816]">
                      5.5 Security and Protection
                    </h3>
                    <p className="mt-1.5">
                      Information may be disclosed when reasonably necessary to
                      protect the rights, safety, property or security of users,
                      schools or SkoolMantra.
                    </p>
                  </div>
                </div>
              </section>

              {/* 6. Data Security */}
              <section
                id="data-security"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  6. Data Security
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    We take reasonable technical and organisational measures to
                    protect information against unauthorised access, alteration,
                    disclosure, loss or misuse.
                  </p>
                  <p>Our security practices may include:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Authentication and access controls</li>
                    <li>Role-based permissions</li>
                    <li>Secure communication practices</li>
                    <li>Protection of account credentials</li>
                    <li>Access monitoring and security controls</li>
                    <li>Backup and recovery procedures, where implemented</li>
                  </ul>
                  <p>
                    Access to information is intended to be limited to
                    authorised users who require it for legitimate purposes.
                  </p>
                  <p>
                    No method of electronic transmission or storage is
                    completely secure. While we take reasonable steps to protect
                    information, absolute security cannot be guaranteed.
                  </p>
                </div>
              </section>

              {/* 7. Cookies and Tracking Technologies */}
              <section
                id="cookies-and-tracking-technologies"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  7. Cookies and Tracking Technologies
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Our website and platform may use cookies, session
                    identifiers and similar technologies to:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Maintain user login sessions</li>
                    <li>Remember user preferences</li>
                    <li>Support platform functionality</li>
                    <li>Improve website performance</li>
                    <li>Understand website usage</li>
                  </ul>
                  <p>
                    Users can manage or disable cookies through their browser
                    settings. Certain platform functions may not operate
                    correctly if essential cookies are disabled.
                  </p>
                  <p>
                    If analytics or advertising technologies are introduced,
                    their use will be subject to applicable disclosure and
                    consent requirements.
                  </p>
                </div>
              </section>

              {/* 8. Third-Party Services */}
              <section
                id="third-party-services"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  8. Third-Party Services
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra may use third-party services to support platform
                    functionality, such as:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Cloud hosting and infrastructure providers</li>
                    <li>Payment processing providers</li>
                    <li>Email and communication services</li>
                    <li>Analytics and monitoring tools</li>
                    <li>Authentication and integration services</li>
                  </ul>
                  <p>
                    The actual providers used may vary depending on the deployed
                    platform and enabled services.
                  </p>
                  <p>
                    Third-party providers process information under their
                    respective privacy policies and applicable agreements.
                  </p>
                  <p>
                    We encourage users to review the privacy policies of
                    relevant third-party services.
                  </p>
                </div>
              </section>

              {/* 9. Mobile Application Permissions */}
              <section
                id="mobile-application-permissions"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  9. Mobile Application Permissions
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Depending on the features enabled by the school and the
                    mobile application, the app may request the following
                    permissions:
                  </p>
                  <ul className="list-disc space-y-2 pl-6">
                    <li>
                      <strong>Camera:</strong> To capture profile photographs or
                      documents.
                    </li>
                    <li>
                      <strong>Photos and Storage:</strong> To upload or access
                      permitted documents and media.
                    </li>
                    <li>
                      <strong>Internet Access:</strong> To connect with platform
                      services and synchronise information.
                    </li>
                    <li>
                      <strong>Notifications:</strong> To receive school
                      announcements, attendance updates, fee reminders and other
                      relevant notifications.
                    </li>
                    <li>
                      <strong>Location:</strong> If transport or location-based
                      functionality is enabled, location permission may be
                      requested for the relevant feature.
                    </li>
                  </ul>
                  <p>
                    Permissions are requested when necessary for supported
                    functionality. Users can manage application permissions
                    through their device settings.
                  </p>
                </div>
              </section>

              {/* 10. Data Retention */}
              <section
                id="data-retention"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  10. Data Retention
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    We retain information for as long as reasonably necessary to
                    provide our services, maintain school records, fulfil
                    contractual obligations and comply with applicable legal
                    requirements.
                  </p>
                  <p>Data retention periods may depend on:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>The school&apos;s service agreement</li>
                    <li>The purpose for which information was collected</li>
                    <li>Applicable educational and legal requirements</li>
                    <li>Account status and operational requirements</li>
                  </ul>
                  <p>
                    Requests for deletion may be subject to school instructions,
                    contractual obligations and applicable record-retention
                    laws.
                  </p>
                  <p>
                    Where deletion is permitted and required, we will take
                    reasonable steps to delete or anonymise the relevant
                    information.
                  </p>
                </div>
              </section>

              {/* 11. Your Rights */}
              <section
                id="your-rights"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  11. Your Rights
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>Subject to applicable law, users may have the right to:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Request access to their personal information</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Request deletion of eligible personal information</li>
                    <li>
                      Request information about how their data is processed
                    </li>
                    <li>
                      Withdraw consent where processing is based on consent
                    </li>
                    <li>
                      Raise concerns about the handling of their information
                    </li>
                  </ul>
                  <p>
                    Students, parents and guardians may need to contact their
                    respective educational institution for requests concerning
                    school-managed academic or administrative records.
                  </p>
                  <p>
                    For privacy-related requests, contact us using the details
                    provided in the Contact section.
                  </p>
                </div>
              </section>

              {/* 12. Children's Privacy */}
              <section
                id="childrens-privacy"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  12. Children&apos;s Privacy
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    SkoolMantra is a school management platform that may process
                    information relating to students, including children.
                  </p>
                  <p>
                    Student information is generally provided and managed by the
                    respective educational institution through authorised users.
                  </p>
                  <p>
                    Schools are responsible for ensuring that the collection and
                    processing of student information is authorised and complies
                    with applicable laws, including requirements relating to
                    parental or guardian consent where applicable.
                  </p>
                  <p>
                    We do not intend to use children&apos;s personal information
                    for unrelated advertising or marketing purposes.
                  </p>
                  <p>
                    If you believe that a child&apos;s information has been
                    provided or processed without appropriate authorisation,
                    please contact us.
                  </p>
                </div>
              </section>

              {/* 13. Changes to This Privacy Policy */}
              <section id="changes-to-this-privacy-policy" className="scroll-mt-28">
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  13. Changes to This Privacy Policy
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    We may update this Privacy Policy from time to time to
                    reflect changes in our services, technology, legal
                    requirements or privacy practices.
                  </p>
                  <p>
                    Updated versions will be published on our website with a
                    revised &ldquo;Last Updated&rdquo; date.
                  </p>
                  <p>
                    Users are encouraged to review this page periodically.
                  </p>
                </div>
              </section>

              {/* Contact Us Section */}
              <section className="mt-12 rounded-[24px] border border-[#CBEAD9] bg-gradient-to-br from-[#F2FAF6] via-white to-[#ECF8F2] p-7 sm:p-9 shadow-[0_12px_32px_rgba(0,42,32,0.06)]">
                <h2 className="font-heading text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#111816]">
                  Questions About Your Privacy? We&apos;re Here to Help.
                </h2>
                <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                  If you have questions, concerns or requests relating to this
                  Privacy Policy or the handling of personal information, please
                  contact us.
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
