"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  ChevronDown,
  FileText,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LegalTabNav, type LegalTab } from "@/components/legal/LegalTabNav";

const TOC_ITEMS = [
  { id: "our-security-commitment", num: "1", label: "Our Security Commitment" },
  { id: "information-we-protect", num: "2", label: "Information We Protect" },
  {
    id: "data-access-and-role-based-permissions",
    num: "3",
    label: "Data Access & Role-Based Permissions",
  },
  {
    id: "account-security-and-authentication",
    num: "4",
    label: "Account Security & Authentication",
  },
  {
    id: "data-encryption-and-secure-communication",
    num: "5",
    label: "Data Encryption & Secure Communication",
  },
  { id: "school-data-separation", num: "6", label: "School Data Separation" },
  {
    id: "data-backup-and-recovery",
    num: "7",
    label: "Data Backup & Recovery",
  },
  {
    id: "monitoring-and-threat-prevention",
    num: "8",
    label: "Monitoring & Threat Prevention",
  },
  {
    id: "data-storage-and-third-party-services",
    num: "9",
    label: "Data Storage & Third-Party Services",
  },
  {
    id: "data-retention-and-deletion",
    num: "10",
    label: "Data Retention & Deletion",
  },
  {
    id: "security-incident-management",
    num: "11",
    label: "Security Incident Management",
  },
  {
    id: "user-and-school-responsibilities",
    num: "12",
    label: "User & School Responsibilities",
  },
];

export function DataSecurityClient({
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
            <Lock className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
            Trust &amp; Security
          </span>

          <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111816]">
            Data Security
          </h1>

          <p className="mt-3 font-heading text-[18px] sm:text-[20px] font-semibold text-[#0F8A64]">
            Your School&apos;s Data. Protected with Care.
          </p>

          <p className="mx-auto mt-2.5 max-w-[660px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
            At SkoolMantra, protecting school information is an important part
            of delivering a reliable and trusted school management platform.
          </p>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DCECE4] bg-white px-4 py-1.5 font-sans text-[12.5px] font-medium text-[#374151] shadow-2xs">
            <FileText
              className="h-3.5 w-3.5 text-[#0F8A64]"
              aria-hidden="true"
            />
            <span>Last Updated: 17 December 2026</span>
          </p>

          <LegalTabNav activeTab="security" onSelectTab={onSelectTab} />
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
                <span>On This Page (12 Sections)</span>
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
              {/* 1. Our Security Commitment */}
              <section
                id="our-security-commitment"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  1. Our Security Commitment
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Protecting school information is a priority at SkoolMantra.
                  </p>
                  <p>
                    School OS may handle important institutional information,
                    including student records, academic information, financial
                    records, staff details and parent information.
                  </p>
                  <p>
                    We aim to maintain appropriate technical and organisational
                    safeguards to protect this information against unauthorised
                    access, misuse, loss or disclosure.
                  </p>
                </div>
              </section>

              {/* 2. Information We Protect */}
              <section
                id="information-we-protect"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  2. Information We Protect
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Depending on the modules and services used, information may
                    include:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Student and admission records</li>
                    <li>Parent and guardian details</li>
                    <li>Academic and examination information</li>
                    <li>Attendance records</li>
                    <li>Fee and financial information</li>
                    <li>Staff and employee records</li>
                    <li>School administrative documents</li>
                    <li>User accounts and authentication information</li>
                    <li>Uploaded photographs and documents</li>
                  </ul>
                  <p>
                    Access to such information should be limited to authorised
                    users.
                  </p>
                </div>
              </section>

              {/* 3. Data Access & Role-Based Permissions */}
              <section
                id="data-access-and-role-based-permissions"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  3. Data Access &amp; Role-Based Permissions
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    School OS supports role-based access to help institutions
                    manage who can view or manage information.
                  </p>
                  <p>Depending on configuration, roles may include:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>School Administrator</li>
                    <li>Branch Administrator</li>
                    <li>Teacher</li>
                    <li>Accountant</li>
                    <li>Student</li>
                    <li>Parent</li>
                  </ul>
                  <p>
                    Users should only access information relevant to their
                    assigned responsibilities.
                  </p>
                  <p>
                    Schools are responsible for assigning appropriate roles and
                    permissions to their users.
                  </p>
                </div>
              </section>

              {/* 4. Account Security & Authentication */}
              <section
                id="account-security-and-authentication"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  4. Account Security &amp; Authentication
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    User accounts are protected through the platform&apos;s
                    authentication and account-access mechanisms.
                  </p>
                  <p>Users should:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Use strong and unique passwords.</li>
                    <li>Keep login credentials confidential.</li>
                    <li>Avoid sharing accounts.</li>
                    <li>Sign out from shared or public devices.</li>
                    <li>Report suspicious login activity.</li>
                    <li>Keep their registered contact information updated.</li>
                  </ul>
                  <p>
                    Additional authentication safeguards may be made available
                    depending on platform configuration.
                  </p>
                </div>
              </section>

              {/* 5. Data Encryption & Secure Communication */}
              <section
                id="data-encryption-and-secure-communication"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  5. Data Encryption &amp; Secure Communication
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Secure communication is important when accessing school
                    information.
                  </p>
                  <p>
                    SkoolMantra aims to use appropriate security practices to
                    protect information during transmission and storage.
                  </p>
                  <p>
                    The actual encryption standards and technical safeguards
                    depend on the deployed infrastructure and must be verified
                    before being stated as specific security guarantees.
                  </p>
                  <p>
                    Users should access School OS through trusted devices and
                    secure internet connections.
                  </p>
                </div>
              </section>

              {/* 6. School Data Separation */}
              <section
                id="school-data-separation"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  6. School Data Separation
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    School information should only be accessible to the relevant
                    institution and its authorised users.
                  </p>
                  <p>
                    Where the platform uses separate institutional environments,
                    access controls and data-separation mechanisms are intended
                    to prevent unauthorised access between schools.
                  </p>
                  <p>
                    The actual isolation architecture must be verified against
                    the deployed ERP configuration.
                  </p>
                </div>
              </section>

              {/* 7. Data Backup & Recovery */}
              <section
                id="data-backup-and-recovery"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  7. Data Backup &amp; Recovery
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Data availability and recovery are important for school
                    operations.
                  </p>
                  <p>
                    Backup and recovery arrangements may depend on the deployed
                    infrastructure and applicable service configuration.
                  </p>
                  <p>
                    Where backup services are enabled, they are intended to
                    support data recovery in the event of accidental loss,
                    technical failure or other operational incidents.
                  </p>
                  <p>
                    Schools should follow recommended data-management practices
                    and maintain copies of critical records where appropriate.
                  </p>
                </div>
              </section>

              {/* 8. Monitoring & Threat Prevention */}
              <section
                id="monitoring-and-threat-prevention"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  8. Monitoring &amp; Threat Prevention
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    We aim to protect the platform against unauthorised access
                    and misuse.
                  </p>
                  <p>
                    Depending on implemented technical controls, security
                    practices may include:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Access monitoring</li>
                    <li>Authentication checks</li>
                    <li>Permission validation</li>
                    <li>Suspicious activity review</li>
                    <li>Software updates</li>
                    <li>Vulnerability remediation</li>
                    <li>Protection against malicious activity</li>
                  </ul>
                  <p>
                    No online system can be guaranteed to be completely free
                    from security risks.
                  </p>
                </div>
              </section>

              {/* 9. Data Storage & Third-Party Services */}
              <section
                id="data-storage-and-third-party-services"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  9. Data Storage &amp; Third-Party Services
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    School OS may rely on third-party services for
                    infrastructure, hosting, communications, payment processing
                    or other platform functionality.
                  </p>
                  <p>
                    Information handled by these providers is subject to the
                    applicable service arrangements and privacy practices.
                  </p>
                  <p>
                    The actual service providers and data-storage locations
                    should be verified against the deployed platform.
                  </p>
                  <p>
                    We aim to use relevant providers and configurations that
                    support appropriate data protection and security
                    requirements.
                  </p>
                </div>
              </section>

              {/* 10. Data Retention & Deletion */}
              <section
                id="data-retention-and-deletion"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  10. Data Retention &amp; Deletion
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Information is retained according to service requirements,
                    institutional agreements and applicable legal obligations.
                  </p>
                  <p>Data retention and deletion may depend on:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>School subscription status</li>
                    <li>Institutional requirements</li>
                    <li>Applicable legal obligations</li>
                    <li>Data-retention arrangements</li>
                    <li>Account and service termination</li>
                  </ul>
                  <p>
                    Requests relating to school-managed records may need to be
                    submitted through the respective educational institution.
                  </p>
                </div>
              </section>

              {/* 11. Security Incident Management */}
              <section
                id="security-incident-management"
                className="scroll-mt-28 border-b border-[#EAEAEA] pb-8"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  11. Security Incident Management
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    If a suspected security incident or unauthorised disclosure
                    is identified, appropriate investigation and response
                    measures should be taken.
                  </p>
                  <p>
                    Depending on the nature of the incident, these measures may
                    include:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Investigating the reported issue</li>
                    <li>Identifying affected systems or information</li>
                    <li>Taking steps to contain the incident</li>
                    <li>Applying appropriate corrective measures</li>
                    <li>Communicating with affected parties where required</li>
                    <li>Meeting applicable legal reporting obligations</li>
                  </ul>
                  <p>
                    Users should report suspected security issues as soon as
                    possible.
                  </p>
                </div>
              </section>

              {/* 12. User & School Responsibilities */}
              <section
                id="user-and-school-responsibilities"
                className="scroll-mt-28"
              >
                <h2 className="font-heading text-2xl font-bold text-[#111816]">
                  12. User &amp; School Responsibilities
                </h2>
                <div className="mt-3.5 space-y-3.5">
                  <p>
                    Security is a shared responsibility between SkoolMantra and
                    the educational institutions using the platform.
                  </p>
                  <p>Schools and users should:</p>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Assign appropriate user permissions.</li>
                    <li>Remove access when staff members leave.</li>
                    <li>Maintain strong account credentials.</li>
                    <li>Avoid sharing passwords.</li>
                    <li>Use trusted devices.</li>
                    <li>Protect student and parent information.</li>
                    <li>Report suspicious activity.</li>
                    <li>
                      Ensure that uploaded information is authorised and lawful.
                    </li>
                  </ul>
                  <p>
                    Schools should also ensure that their users follow
                    applicable institutional data-protection policies.
                  </p>
                </div>
              </section>

              {/* Contact Us Section */}
              <section className="mt-12 rounded-[24px] border border-[#CBEAD9] bg-gradient-to-br from-[#F2FAF6] via-white to-[#ECF8F2] p-7 sm:p-9 shadow-[0_12px_32px_rgba(0,42,32,0.06)]">
                <h2 className="font-heading text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#111816]">
                  Have a Security Concern? Contact Us.
                </h2>
                <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
                  If you have identified a potential security issue or have
                  concerns about the protection of your information, please
                  contact our team.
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
