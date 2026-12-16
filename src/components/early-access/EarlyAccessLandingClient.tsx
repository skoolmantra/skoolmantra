"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Layers,
  MapPin,
  Network,
  Phone,
  School,
  Sparkles,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const EARLY_ACCESS_WHATSAPP_NUMBER = "919335619629";

const HIGHLIGHTS = [
  { icon: Layers, label: "Complete School Management" },
  { icon: Network, label: "Connected Departments" },
  { icon: Sparkles, label: "Smarter School Operations" },
];

export function EarlyAccessLandingClient() {
  const [schoolName, setSchoolName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [awaitingReturn, setAwaitingReturn] = useState(false);
  const [showHurray, setShowHurray] = useState(false);
  const [confirmedSent, setConfirmedSent] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!awaitingReturn) return;

    const handleReturn = () => {
      if (document.visibilityState === "visible") {
        setShowHurray(true);
        setAwaitingReturn(false);
      }
    };

    const handleFocus = () => {
      setShowHurray(true);
      setAwaitingReturn(false);
    };

    document.addEventListener("visibilitychange", handleReturn);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("visibilitychange", handleReturn);
      window.removeEventListener("focus", handleFocus);
    };
  }, [awaitingReturn]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!schoolName.trim()) {
      nextErrors.schoolName = "Please enter your school name.";
    }
    if (!ownerName.trim()) {
      nextErrors.ownerName = "Please enter the owner or principal name.";
    }
    if (!whatsappNumber) {
      nextErrors.whatsappNumber = "Please enter a 10-digit mobile number.";
    } else if (!/^[0-9]{10}$/.test(whatsappNumber)) {
      nextErrors.whatsappNumber = "Please enter a valid 10-digit mobile number.";
    }
    if (!city.trim()) {
      nextErrors.city = "Please enter your city.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const message = [
      "Hello SkoolMantra Team!",
      "",
      "I would like to request FREE EARLY ACCESS to SkoolMantra School OS.",
      "",
      `School Name: ${schoolName.trim()}`,
      `Owner / Principal Name: ${ownerName.trim()}`,
      `WhatsApp Number: ${whatsappNumber.trim()}`,
      `City: ${city.trim()}`,
      "",
      "Please guide me through the Early Access process.",
      "",
      "Thank you!",
    ].join("\n");

    const url = `https://wa.me/${EARLY_ACCESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    setAwaitingReturn(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative flex min-h-[calc(100vh-86px)] w-full items-center overflow-x-clip bg-gradient-to-br from-[#F2FAF6] via-[#F9FDFA] to-white py-8 sm:py-10 lg:py-8">
      {/* Subtle Green Decorative Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15,138,100,0.16) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[340px] w-[340px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE — Minimal Text-Only Introduction */}
          <div
            className={cn(
              "lg:col-span-6 transition-all duration-700 ease-out motion-reduce:transition-none",
              mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBEAD9] bg-[#E8F7F0] px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#0E5A42]">
              <Sparkles className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
              EARLY ACCESS PROGRAMME
            </span>

            <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816]">
              Be Among the <span className="text-[#0F8A64]">First.</span>
            </h1>

            <p className="mt-3 max-w-[460px] font-sans text-[16px] sm:text-[17px] leading-relaxed text-[#4B5563]">
              Experience a smarter way to manage your school with SkoolMantra
              School OS.
            </p>

            {/* Three Clean Minimal Highlights */}
            <ul className="mt-6 space-y-3 border-l-2 border-[#CBEAD9] pl-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 font-sans text-[15px] font-semibold text-[#1F2937]"
                  >
                    <span className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#0F8A64]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT SIDE — Compact White Request Form Card */}
          <div
            className={cn(
              "lg:col-span-6 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
              mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            )}
          >
            <div className="mx-auto max-w-[460px] overflow-hidden rounded-[24px] border border-[#D4E9DE] bg-white shadow-[0_20px_50px_rgba(0,42,32,0.08)]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0B4E3B] via-[#0F8A64] to-[#34D399]" />

              <div className="p-5 sm:p-7">
                {showHurray ? (
                  <div className="py-3 text-center">
                    <style>{`
                      @keyframes eaCheckPop {
                        0% { transform: scale(0.75); opacity: 0; }
                        60% { transform: scale(1.06); opacity: 1; }
                        100% { transform: scale(1); opacity: 1; }
                      }
                      .ea-check-pop {
                        animation: eaCheckPop 480ms ease-out both;
                      }
                      @media (prefers-reduced-motion: reduce) {
                        .ea-check-pop {
                          animation: none !important;
                        }
                      }
                    `}</style>

                    {/* Prominent Green Success Checkmark */}
                    <div className="ea-check-pop relative mx-auto flex h-18 w-18 items-center justify-center rounded-full bg-[#E8F7F0] text-[#0F8A64] ring-8 ring-[#F2FAF6]">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F8A64] text-white shadow-[0_8px_22px_rgba(15,138,100,0.34)]">
                        <Check className="h-7 w-7 stroke-[2.8]" aria-hidden="true" />
                      </span>
                    </div>

                    <h2 className="mt-5 font-heading text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#111816]">
                      Hurray! 🎉
                    </h2>

                    <p className="mt-1.5 font-heading text-[18px] sm:text-[20px] font-bold text-[#0F8A64]">
                      {confirmedSent
                        ? "Successfully Registered for Early Access!"
                        : "You're One Step Closer!"}
                    </p>

                    <p className="mt-3 font-sans text-[14px] leading-relaxed text-[#4B5563]">
                      Thank you for choosing SkoolMantra School OS. We look
                      forward to connecting with your school.
                    </p>

                    <p className="mt-2 font-sans text-[12.5px] font-semibold text-[#0E5A42]">
                      Your Early Access request journey has started.
                    </p>

                    {!confirmedSent && (
                      <div className="mt-5 rounded-2xl border border-[#DCECE4] bg-[#F5FBF8] p-4">
                        <p className="font-sans text-[13px] font-medium text-[#1F2937]">
                          Have you sent your WhatsApp request?
                        </p>
                        <button
                          type="button"
                          onClick={() => setConfirmedSent(true)}
                          className="mt-2.5 inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#0F8A64] bg-white px-5 font-sans text-[13.5px] font-semibold text-[#0B4E3B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8F7F0] cursor-pointer"
                        >
                          <Check className="h-4 w-4 text-[#0F8A64]" aria-hidden="true" />
                          <span>Yes, I&apos;ve Sent It</span>
                        </button>
                      </div>
                    )}

                    <div className="mt-6">
                      <Link
                        href="/"
                        style={{ color: "#FFFFFF" }}
                        className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-6 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_24px_rgba(15,138,100,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B6E4F]"
                      >
                        <span>Back to Home</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
                <span className="inline-block rounded-full bg-[#E8F7F0] px-3 py-0.5 font-sans text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#0E5A42]">
                  FREE EARLY ACCESS
                </span>

                <h2 className="mt-2.5 font-heading text-2xl sm:text-[25px] font-bold tracking-[-0.02em] text-[#111816]">
                  Request Early Access
                </h2>
                <p className="mt-1 font-sans text-[13.5px] text-[#4B5563]">
                  Get started with SkoolMantra School OS.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-4 space-y-3"
                >
                  {/* 1. School Name */}
                  <div>
                    <label
                      htmlFor="ea-school-name"
                      className="block font-sans text-[12.5px] font-semibold text-[#1F2937]"
                    >
                      School Name <span className="text-[#0F8A64]">*</span>
                    </label>
                    <div className="relative mt-1">
                      <School
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <input
                        id="ea-school-name"
                        type="text"
                        required
                        value={schoolName}
                        onChange={(e) => {
                          setSchoolName(e.target.value);
                          if (errors.schoolName)
                            setErrors((prev) => ({ ...prev, schoolName: "" }));
                        }}
                        placeholder="Enter your school name"
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[#FAFDFB] pl-10 pr-4 font-sans text-[14px] text-[#111816] placeholder:text-[#9CA3AF] transition-colors focus:bg-white focus:outline-none",
                          errors.schoolName
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#D6E6DF] focus:border-[#0F8A64]"
                        )}
                      />
                    </div>
                    {errors.schoolName && (
                      <p className="mt-1 font-sans text-[11.5px] text-red-600">
                        {errors.schoolName}
                      </p>
                    )}
                  </div>

                  {/* 2. Owner / Principal Name */}
                  <div>
                    <label
                      htmlFor="ea-owner-name"
                      className="block font-sans text-[12.5px] font-semibold text-[#1F2937]"
                    >
                      Owner / Principal Name{" "}
                      <span className="text-[#0F8A64]">*</span>
                    </label>
                    <div className="relative mt-1">
                      <User
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <input
                        id="ea-owner-name"
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => {
                          setOwnerName(e.target.value);
                          if (errors.ownerName)
                            setErrors((prev) => ({ ...prev, ownerName: "" }));
                        }}
                        placeholder="Enter owner or principal name"
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[#FAFDFB] pl-10 pr-4 font-sans text-[14px] text-[#111816] placeholder:text-[#9CA3AF] transition-colors focus:bg-white focus:outline-none",
                          errors.ownerName
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#D6E6DF] focus:border-[#0F8A64]"
                        )}
                      />
                    </div>
                    {errors.ownerName && (
                      <p className="mt-1 font-sans text-[11.5px] text-red-600">
                        {errors.ownerName}
                      </p>
                    )}
                  </div>

                  {/* 3. WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="ea-whatsapp-number"
                      className="block font-sans text-[12.5px] font-semibold text-[#1F2937]"
                    >
                      WhatsApp Number <span className="text-[#0F8A64]">*</span>
                    </label>
                    <div className="relative mt-1">
                      <Phone
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <input
                        id="ea-whatsapp-number"
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        value={whatsappNumber}
                        onChange={(e) => {
                          const digitsOnly = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                          setWhatsappNumber(digitsOnly);
                          if (errors.whatsappNumber)
                            setErrors((prev) => ({
                              ...prev,
                              whatsappNumber: "",
                            }));
                        }}
                        placeholder="Enter 10-digit mobile number"
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[#FAFDFB] pl-10 pr-4 font-sans text-[14px] text-[#111816] placeholder:text-[#9CA3AF] transition-colors focus:bg-white focus:outline-none",
                          errors.whatsappNumber
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#D6E6DF] focus:border-[#0F8A64]"
                        )}
                      />
                    </div>
                    {errors.whatsappNumber && (
                      <p className="mt-1 font-sans text-[11.5px] text-red-600">
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>

                  {/* 4. City */}
                  <div>
                    <label
                      htmlFor="ea-city"
                      className="block font-sans text-[12.5px] font-semibold text-[#1F2937]"
                    >
                      City <span className="text-[#0F8A64]">*</span>
                    </label>
                    <div className="relative mt-1">
                      <MapPin
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <input
                        id="ea-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city)
                            setErrors((prev) => ({ ...prev, city: "" }));
                        }}
                        placeholder="Enter your city"
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[#FAFDFB] pl-10 pr-4 font-sans text-[14px] text-[#111816] placeholder:text-[#9CA3AF] transition-colors focus:bg-white focus:outline-none",
                          errors.city
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#D6E6DF] focus:border-[#0F8A64]"
                        )}
                      />
                    </div>
                    {errors.city && (
                      <p className="mt-1 font-sans text-[11.5px] text-red-600">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    style={{ color: "#FFFFFF" }}
                    className="group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-6 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_24px_rgba(15,138,100,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B6E4F] hover:shadow-[0_14px_28px_rgba(15,138,100,0.32)] cursor-pointer"
                  >
                    <span>Request Early Access</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <p className="pt-0.5 text-center font-sans text-[12px] font-medium text-[#5B6763]">
                    Our team will connect with you shortly.
                  </p>
                </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
