"use client";

import React, { useState } from "react";
import { Check, Info, Loader2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const DESIGNATIONS = [
  "School Owner / Founder",
  "Director / Trustee",
  "Principal",
  "Vice Principal",
  "Administrator",
  "IT / ERP Coordinator",
  "Other",
] as const;

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other",
] as const;

const STUDENT_STRENGTHS = [
  "Under 300",
  "300 – 1,000",
  "1,000 – 2,500",
  "2,500 – 5,000",
  "5,000+ / Multi-Campus",
] as const;

const EXPLORE_AREAS = [
  "Student & Administration",
  "Academics & Examinations",
  "Fees & Accounts",
  "HR & Staff Management",
  "Parent Communication",
  "Campus Management",
  "AI & Reports",
  "Complete School OS",
] as const;

const TIME_PREFERENCES = [
  "Morning (10:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 3:00 PM)",
  "Late Afternoon (3:00 PM – 6:00 PM)",
  "Flexible — Any working hour",
] as const;

interface FormValues {
  fullName: string;
  designation: string;
  phone: string;
  email: string;
  schoolName: string;
  city: string;
  state: string;
  studentStrength: string;
  currentSoftware: string;
  exploreAreas: string[];
  preferredDate: string;
  preferredTime: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  designation: "",
  phone: "",
  email: "",
  schoolName: "",
  city: "",
  state: "",
  studentStrength: "",
  currentSoftware: "",
  exploreAreas: ["Complete School OS"],
  preferredDate: "",
  preferredTime: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.designation) errors.designation = "Please select your designation.";

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter your Phone / WhatsApp number.";
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.schoolName.trim()) {
    errors.schoolName = "Please enter your school name.";
  }
  if (!values.city.trim()) errors.city = "Please enter your city.";
  if (!values.state) errors.state = "Please select your state.";
  if (!values.studentStrength) {
    errors.studentStrength = "Please select approximate student strength.";
  }
  return errors;
}

const INPUT_CLASS =
  "mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 font-sans text-[14.5px] text-[#202124] placeholder:text-[#86868B] transition-colors focus:outline-none";

export function DemoForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleArea = (area: string) => {
    setValues((prev) => {
      const exists = prev.exploreAreas.includes(area);
      const next = exists
        ? prev.exploreAreas.filter((a) => a !== area)
        : [...prev.exploreAreas, area];
      return { ...prev, exploreAreas: next };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[28px] border border-[#E5E7EB] bg-white p-8 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.05)]"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F5F1] text-[#176D5D]">
          <Info className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-heading text-2xl sm:text-3xl font-bold text-[#202124]">
          Request Details Validated (Frontend Preview)
        </h3>
        <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#5F6368]">
          Thank you, <strong className="text-[#202124]">{values.fullName}</strong>.
          Your enquiry for{" "}
          <strong className="text-[#202124]">{values.schoolName}</strong> passed
          validation. Because a live scheduling backend is not connected yet,{" "}
          <strong className="text-[#202124]">no appointment has been booked automatically</strong>.
        </p>
        <div className="mt-5 rounded-2xl bg-[#F5F7F6] p-4 font-sans text-[14px] text-[#5F6368]">
          To coordinate your live walkthrough directly, email{" "}
          <a
            href="mailto:hello@skoolmantra.com"
            className="font-semibold text-[#176D5D] hover:underline"
          >
            hello@skoolmantra.com
          </a>{" "}
          or message us on WhatsApp at{" "}
          <a
            href="https://wa.me/919335619629"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#176D5D] hover:underline"
          >
            +91 93356 19629
          </a>
          .
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-5 font-sans text-[14px] font-medium text-[#202124] transition-colors hover:bg-[#F5F5F7] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Book Your Personalised Demo"
      className="rounded-[28px] border border-[#E5E7EB] bg-white p-6 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.05)] space-y-8"
    >
      {/* Group 1: About You */}
      <div>
        <h3 className="font-heading text-[18px] font-bold text-[#202124]">
          About You
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="demo-fullname"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Full Name <span className="text-[#269B83]">*</span>
            </label>
            <input
              id="demo-fullname"
              type="text"
              required
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Enter your full name"
              className={cn(
                INPUT_CLASS,
                errors.fullName
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-designation"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Designation <span className="text-[#269B83]">*</span>
            </label>
            <select
              id="demo-designation"
              required
              value={values.designation}
              onChange={(e) => handleChange("designation", e.target.value)}
              className={cn(
                INPUT_CLASS,
                errors.designation
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            >
              <option value="">Select designation</option>
              {DESIGNATIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.designation && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.designation}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-phone"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Phone / WhatsApp Number <span className="text-[#269B83]">*</span>
            </label>
            <input
              id="demo-phone"
              type="tel"
              required
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+91 98765 43210"
              className={cn(
                INPUT_CLASS,
                errors.phone
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
            {errors.phone && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-email"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Email Address <span className="text-[#269B83]">*</span>
            </label>
            <input
              id="demo-email"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="principal@school.edu.in"
              className={cn(
                INPUT_CLASS,
                errors.email
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Group 2: About Your Institution */}
      <div className="border-t border-[#EFEFEF] pt-7">
        <h3 className="font-heading text-[18px] font-bold text-[#202124]">
          About Your Institution
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="demo-school"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              School Name <span className="text-[#269B83]">*</span>
            </label>
            <input
              id="demo-school"
              type="text"
              required
              autoComplete="organization"
              value={values.schoolName}
              onChange={(e) => handleChange("schoolName", e.target.value)}
              placeholder="Enter your school or institution name"
              className={cn(
                INPUT_CLASS,
                errors.schoolName
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
            {errors.schoolName && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.schoolName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-city"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              City <span className="text-[#269B83]">*</span>
            </label>
            <input
              id="demo-city"
              type="text"
              required
              value={values.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="City"
              className={cn(
                INPUT_CLASS,
                errors.city
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
            {errors.city && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-state"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              State <span className="text-[#269B83]">*</span>
            </label>
            <select
              id="demo-state"
              required
              value={values.state}
              onChange={(e) => handleChange("state", e.target.value)}
              className={cn(
                INPUT_CLASS,
                errors.state
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            >
              <option value="">Select state</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {errors.state && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.state}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-strength"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Approximate Student Strength{" "}
              <span className="text-[#269B83]">*</span>
            </label>
            <select
              id="demo-strength"
              required
              value={values.studentStrength}
              onChange={(e) => handleChange("studentStrength", e.target.value)}
              className={cn(
                INPUT_CLASS,
                errors.studentStrength
                  ? "border-rose-500"
                  : "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            >
              <option value="">Select student range</option>
              {STUDENT_STRENGTHS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.studentStrength && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.studentStrength}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-software"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Current School Management Software{" "}
              <span className="text-[#86868B] font-normal">(Optional)</span>
            </label>
            <input
              id="demo-software"
              type="text"
              value={values.currentSoftware}
              onChange={(e) => handleChange("currentSoftware", e.target.value)}
              placeholder="e.g. Excel, legacy ERP, or none"
              className={cn(
                INPUT_CLASS,
                "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
          </div>
        </div>
      </div>

      {/* Group 3: What Would You Like to Explore? */}
      <div className="border-t border-[#EFEFEF] pt-7">
        <h3 className="font-heading text-[18px] font-bold text-[#202124]">
          What Would You Like to Explore?
        </h3>
        <p className="mt-1 font-sans text-[13.5px] text-[#5F6368]">
          Select all areas relevant to your school.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {EXPLORE_AREAS.map((area) => {
            const selected = values.exploreAreas.includes(area);
            return (
              <button
                key={area}
                type="button"
                onClick={() => toggleArea(area)}
                aria-pressed={selected}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-[13.5px] font-medium transition-all cursor-pointer",
                  selected
                    ? "border-[#269B83] bg-[#E8F5F1] text-[#176D5D]"
                    : "border-[#E5E7EB] bg-white text-[#5F6368] hover:border-[#269B83]/40 hover:text-[#202124]"
                )}
              >
                {selected && (
                  <Check className="h-3.5 w-3.5 text-[#269B83]" aria-hidden="true" />
                )}
                <span>{area}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 4: Preferred Schedule */}
      <div className="border-t border-[#EFEFEF] pt-7">
        <h3 className="font-heading text-[18px] font-bold text-[#202124]">
          Preferred Schedule
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="demo-date"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Preferred Demo Date
            </label>
            <input
              id="demo-date"
              type="date"
              value={values.preferredDate}
              onChange={(e) => handleChange("preferredDate", e.target.value)}
              className={cn(
                INPUT_CLASS,
                "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            />
          </div>

          <div>
            <label
              htmlFor="demo-time"
              className="block font-sans text-[13.5px] font-medium text-[#202124]"
            >
              Preferred Time
            </label>
            <select
              id="demo-time"
              value={values.preferredTime}
              onChange={(e) => handleChange("preferredTime", e.target.value)}
              className={cn(
                INPUT_CLASS,
                "border-[#E5E7EB] focus:border-[#269B83]"
              )}
            >
              <option value="">Select preferred time</option>
              {TIME_PREFERENCES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          style={{ color: "#FFFFFF" }}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#269B83] font-sans text-[15.5px] font-semibold !text-white transition-colors hover:bg-[#176D5D] disabled:opacity-70 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <span>Schedule My Demo</span>
          )}
        </button>
        <p className="mt-3 text-center font-sans text-[13px] text-[#5F6368]">
          Our team will connect with you to confirm the demo schedule.
        </p>
      </div>
    </form>
  );
}
