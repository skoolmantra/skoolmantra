"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";
import {
  buildEarlyAccessWhatsAppUrl,
  INDIAN_STATES_AND_UTS,
  type EarlyAccessSubmission,
} from "@/lib/early-access";

const STORAGE_KEY = "skoolmantra_early_access_submission";

export function EarlyAccessWhatsAppFlow() {
  const [form, setForm] = useState<EarlyAccessSubmission>({
    schoolName: "",
    ownerName: "",
    mobile: "",
    city: "",
    state: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] =
    useState<EarlyAccessSubmission | null>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as EarlyAccessSubmission;
        if (parsed.schoolName && parsed.ownerName && parsed.mobile) {
          setSubmittedData(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleFieldChange =
    (field: keyof EarlyAccessSubmission) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value =
        field === "mobile"
          ? e.target.value.replace(/[^0-9]/g, "").slice(0, 10)
          : e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (error) setError(null);
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleaned: EarlyAccessSubmission = {
      schoolName: form.schoolName.trim(),
      ownerName: form.ownerName.trim(),
      mobile: form.mobile.replace(/\D/g, ""),
      city: form.city.trim(),
      state: form.state.trim(),
    };

    if (
      !cleaned.schoolName ||
      !cleaned.ownerName ||
      !cleaned.mobile ||
      !cleaned.city ||
      !cleaned.state
    ) {
      setError("Please fill in all five required fields.");
      return;
    }

    if (cleaned.mobile.length !== 10) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
    } catch {
      // Ignore storage errors
    }

    const whatsappUrl = buildEarlyAccessWhatsAppUrl(cleaned);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedData(cleaned);
  };

  // Dedicated Confirmation Page (Inkwelly-inspired)
  if (submittedData) {
    const whatsappUrl = buildEarlyAccessWhatsAppUrl(submittedData);

    return (
      <div className="mx-auto max-w-[540px] rounded-[28px] border border-[#DCECE4] bg-white p-8 sm:p-12 text-center shadow-[0_20px_54px_rgba(0,42,32,0.08)]">
        {/* Green Success Checkmark */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5F6EE] text-[#0F8A64]">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F8A64] text-white shadow-sm">
            <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
          </span>
        </div>

        <h1 className="mt-6 font-heading text-3xl sm:text-[36px] font-bold tracking-[-0.025em] text-[#0F1D21]">
          Request Received!
        </h1>

        <p className="mx-auto mt-3 max-w-[420px] font-sans text-[15.5px] leading-relaxed text-[#4B5563]">
          Thank you for your interest in SCHOOL OS. Our team will contact you to
          guide you through the Early Access process.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            onClick={() => {
              try {
                sessionStorage.removeItem(STORAGE_KEY);
              } catch {
                // Ignore
              }
            }}
            style={{ color: "#FFFFFF" }}
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#0F8A64] px-8 font-sans text-[15px] font-semibold !text-white shadow-[0_8px_22px_rgba(15,138,100,0.26)] transition-all hover:-translate-y-0.5 hover:bg-[#0B6B4D]"
          >
            Done
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#0F8A64]/45 bg-white px-6 font-sans text-[14.5px] font-semibold text-[#0B5A3C] transition-colors hover:bg-[#EBF7F1]"
          >
            <MessageCircle className="h-4 w-4 text-[#0F8A64]" aria-hidden="true" />
            <span>Open WhatsApp Again</span>
          </a>
        </div>
      </div>
    );
  }

  // Dedicated 5-Field Early Access Form Page
  return (
    <div className="mx-auto max-w-[560px] rounded-[28px] border border-[#DCECE4] bg-white p-7 sm:p-10 shadow-[0_20px_54px_rgba(0,42,32,0.08)]">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE6D8] bg-[#E5F6EE] px-3.5 py-1 font-sans text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0E5A42]">
          <Sparkles className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
          <span>SCHOOL OS · FREE EARLY ACCESS</span>
        </span>

        <h1 className="mt-4 font-heading text-3xl sm:text-[36px] font-bold tracking-[-0.025em] text-[#0F1D21]">
          Request Free Early Access
        </h1>

        <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#4B5563]">
          Enter your school details below to open WhatsApp with your Early
          Access request ready to send.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-sans text-[13px] font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* 1. School Name */}
        <div>
          <label
            htmlFor="ea-school-name"
            className="block font-sans text-[13px] font-semibold text-[#111816]"
          >
            School Name <span className="text-[#0F8A64]">*</span>
          </label>
          <input
            id="ea-school-name"
            type="text"
            required
            value={form.schoolName}
            onChange={handleFieldChange("schoolName")}
            placeholder="Enter your school name"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE8E3] bg-[#FAFDFB] px-3.5 font-sans text-[14.5px] text-[#111816] placeholder:text-[#86868B] focus:border-[#0F8A64] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F8A64]/15"
          />
        </div>

        {/* 2. Principal / Owner Name */}
        <div>
          <label
            htmlFor="ea-owner-name"
            className="block font-sans text-[13px] font-semibold text-[#111816]"
          >
            Principal / Owner Name <span className="text-[#0F8A64]">*</span>
          </label>
          <input
            id="ea-owner-name"
            type="text"
            required
            value={form.ownerName}
            onChange={handleFieldChange("ownerName")}
            placeholder="Enter your full name"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE8E3] bg-[#FAFDFB] px-3.5 font-sans text-[14.5px] text-[#111816] placeholder:text-[#86868B] focus:border-[#0F8A64] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F8A64]/15"
          />
        </div>

        {/* 3. Mobile / WhatsApp Number (+91) */}
        <div>
          <label
            htmlFor="ea-mobile"
            className="block font-sans text-[13px] font-semibold text-[#111816]"
          >
            Mobile / WhatsApp Number <span className="text-[#0F8A64]">*</span>
          </label>
          <div className="mt-1.5 flex h-11 overflow-hidden rounded-xl border border-[#DCE8E3] bg-[#FAFDFB] focus-within:border-[#0F8A64] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0F8A64]/15">
            <span className="inline-flex items-center border-r border-[#DCE8E3] bg-[#EEF7F2] px-3.5 font-sans text-[14px] font-semibold text-[#0B5A3C]">
              +91
            </span>
            <input
              id="ea-mobile"
              type="tel"
              inputMode="numeric"
              required
              value={form.mobile}
              onChange={handleFieldChange("mobile")}
              placeholder="10-digit mobile number"
              className="h-full w-full bg-transparent px-3.5 font-sans text-[14.5px] text-[#111816] placeholder:text-[#86868B] focus:outline-none"
            />
          </div>
        </div>

        {/* 4. City & 5. State */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ea-city"
              className="block font-sans text-[13px] font-semibold text-[#111816]"
            >
              City <span className="text-[#0F8A64]">*</span>
            </label>
            <input
              id="ea-city"
              type="text"
              required
              value={form.city}
              onChange={handleFieldChange("city")}
              placeholder="Enter city"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE8E3] bg-[#FAFDFB] px-3.5 font-sans text-[14.5px] text-[#111816] placeholder:text-[#86868B] focus:border-[#0F8A64] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F8A64]/15"
            />
          </div>

          <div>
            <label
              htmlFor="ea-state"
              className="block font-sans text-[13px] font-semibold text-[#111816]"
            >
              State <span className="text-[#0F8A64]">*</span>
            </label>
            <select
              id="ea-state"
              required
              value={form.state}
              onChange={handleFieldChange("state")}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE8E3] bg-[#FAFDFB] px-3.5 font-sans text-[14.5px] text-[#111816] focus:border-[#0F8A64] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F8A64]/15"
            >
              <option value="">Select state / UT</option>
              {INDIAN_STATES_AND_UTS.map((stateName) => (
                <option key={stateName} value={stateName}>
                  {stateName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          style={{ color: "#FFFFFF" }}
          className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-6 font-sans text-[15px] font-semibold !text-white shadow-[0_10px_26px_rgba(15,138,100,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#0B6B4D] cursor-pointer"
        >
          <span>Request Early Access</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
