"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  IndianRupee,
  Layers,
  LayoutDashboard,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ERP_DEMO_BASE_URL =
  process.env.NEXT_PUBLIC_ERP_DEMO_URL?.replace(/\/+$/, "") || "";

const LEFT_HIGHLIGHTS = [
  {
    icon: LayoutDashboard,
    label: "Explore the School Dashboard",
  },
  {
    icon: Layers,
    label: "Discover All Key Modules",
  },
  {
    icon: Users,
    label: "Experience Different User Roles",
  },
];

interface DemoRole {
  id: string;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  email: string;
  password: string;
}

const DEMO_ROLES: DemoRole[] = [
  {
    id: "school-admin",
    label: "School Admin",
    desc: "Manage admissions, staff & operations",
    icon: ShieldCheck,
    iconBg: "bg-[#EAF4FD] text-[#1D70B8]",
    email: process.env.NEXT_PUBLIC_DEMO_SCHOOL_ADMIN_EMAIL?.trim() || "",
    password: process.env.NEXT_PUBLIC_DEMO_SCHOOL_ADMIN_PASSWORD?.trim() || "",
  },
  {
    id: "branch-admin",
    label: "Branch Admin",
    desc: "Run campus workflows & branch reports",
    icon: Building2,
    iconBg: "bg-[#F3EEFC] text-[#6D4CC2]",
    email: process.env.NEXT_PUBLIC_DEMO_BRANCH_ADMIN_EMAIL?.trim() || "",
    password: process.env.NEXT_PUBLIC_DEMO_BRANCH_ADMIN_PASSWORD?.trim() || "",
  },
  {
    id: "teacher",
    label: "Teacher",
    desc: "Mark attendance, homework & exams",
    icon: UserCheck,
    iconBg: "bg-[#EBF8FA] text-[#177E8E]",
    email: process.env.NEXT_PUBLIC_DEMO_TEACHER_EMAIL?.trim() || "",
    password: process.env.NEXT_PUBLIC_DEMO_TEACHER_PASSWORD?.trim() || "",
  },
  {
    id: "accountant",
    label: "Accountant",
    desc: "Track fees, receipts & accounts",
    icon: IndianRupee,
    iconBg: "bg-[#FEF5E4] text-[#B4781C]",
    email: process.env.NEXT_PUBLIC_DEMO_ACCOUNTANT_EMAIL?.trim() || "",
    password: process.env.NEXT_PUBLIC_DEMO_ACCOUNTANT_PASSWORD?.trim() || "",
  },
  {
    id: "student-parent",
    label: "Student / Parent",
    desc: "View timetable, results & updates",
    icon: GraduationCap,
    iconBg: "bg-[#E8F7F0] text-[#0E5A42]",
    email: process.env.NEXT_PUBLIC_DEMO_STUDENT_PARENT_EMAIL?.trim() || "",
    password:
      process.env.NEXT_PUBLIC_DEMO_STUDENT_PARENT_PASSWORD?.trim() || "",
  },
];

export function LiveDemoClient() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const authenticate = async (email: string, pass: string) => {
    if (!ERP_DEMO_BASE_URL) {
      setIsSigningIn(false);
      setNotice(
        "Live demo access is currently being prepared. Request Early Access to get guided access to School OS."
      );
      return;
    }

    setIsSigningIn(true);
    setNotice(null);

    try {
      const response = await fetch(`${ERP_DEMO_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password: pass }),
      });

      if (!response.ok) {
        setIsSigningIn(false);
        setNotice(
          "Unable to sign in with these credentials. Please check your details or try another demo role."
        );
        return;
      }

      const data = await response.json().catch(() => ({}));
      const targetUrl =
        typeof data?.redirectUrl === "string" && data.redirectUrl
          ? data.redirectUrl
          : `${ERP_DEMO_BASE_URL}/dashboard`;

      window.location.href = targetUrl;
    } catch {
      setIsSigningIn(false);
      setNotice(
        "We could not reach the School OS demo server right now. Please try again shortly."
      );
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSigningIn) return;

    if (!loginId.trim() || !password.trim()) {
      setNotice("Please enter your Email / Login ID and Password to continue.");
      return;
    }

    await authenticate(loginId.trim(), password);
  };

  const handleRoleSelect = async (role: DemoRole) => {
    if (isSigningIn) return;

    if (!role.email || !role.password) {
      setNotice(
        `${role.label} demo access is not available right now. Request Early Access to get guided access to School OS.`
      );
      return;
    }

    setLoginId(role.email);
    setPassword(role.password);
    await authenticate(role.email, role.password);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-86px)] w-full items-center overflow-x-clip bg-gradient-to-br from-[#EDF9F3] via-[#F7FCF9] to-white py-8 sm:py-10 lg:py-8">
      {/* Subtle Decorative Mint Glows & Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15,138,100,0.18) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[340px] w-[340px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.18) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-1/2 opacity-[0.22]"
        style={{
          backgroundImage: "radial-gradient(#0F8A64 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE — Rich, Balanced Text-Focused Composition */}
          <div
            className={cn(
              "lg:col-span-5 transition-all duration-700 ease-out motion-reduce:transition-none",
              mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBEAD9] bg-white/90 px-4 py-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#0E5A42] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#0F8A64]" />
              INTERACTIVE LIVE DEMO
            </span>

            <h1 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-[50px] font-bold leading-[1.06] tracking-[-0.03em] text-[#111816]">
              See School OS in{" "}
              <span className="text-[#0F8A64]">Action.</span>
            </h1>

            <p className="mt-4 max-w-[460px] font-sans text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#4B5563]">
              Explore SkoolMantra before you get started. Experience how your
              school&apos;s everyday operations work with one connected
              platform.
            </p>

            {/* Three Elevated Feature Highlight Cards */}
            <div className="mt-7 space-y-3">
              {LEFT_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      transitionDelay: mounted ? `${120 + idx * 70}ms` : "0ms",
                    }}
                    className={cn(
                      "flex items-center gap-3.5 rounded-2xl border border-[#D8ECE2] bg-white/90 px-4 py-3.5 shadow-[0_6px_20px_rgba(0,42,32,0.04)] backdrop-blur-xs transition-all duration-500 ease-out motion-reduce:transition-none",
                      mounted
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-3 opacity-0"
                    )}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#0F8A64]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-[15px] font-bold text-[#111816]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE — Prominent White Login & Quick Demo Access Card */}
          <div
            className={cn(
              "lg:col-span-7 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
              mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            )}
          >
            <div className="mx-auto max-w-[600px] overflow-hidden rounded-[26px] border border-[#D4E9DE] bg-white shadow-[0_24px_60px_rgba(0,42,32,0.1)]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0B4E3B] via-[#0F8A64] to-[#34D399]" />

              <div className="p-5 sm:p-7">
                {/* Card Header */}
                <div>
                  <h2 className="font-heading text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#111816]">
                    Welcome to School OS
                  </h2>
                  <p className="mt-1 font-sans text-[13.5px] text-[#4B5563]">
                    Sign in or choose a demo role to explore the platform.
                  </p>
                </div>

                {/* Vertical Sign In Form */}
                <form
                  onSubmit={handleSignIn}
                  noValidate
                  className="mt-4 space-y-3"
                >
                  <div>
                    <label
                      htmlFor="demo-login-id"
                      className="block font-sans text-[12px] font-semibold text-[#1F2937]"
                    >
                      Email / Login ID
                    </label>
                    <div className="relative mt-1">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <input
                        id="demo-login-id"
                        type="text"
                        autoComplete="username"
                        disabled={isSigningIn}
                        value={loginId}
                        onChange={(e) => {
                          setLoginId(e.target.value);
                          if (notice) setNotice(null);
                        }}
                        placeholder="Enter your email or login ID"
                        className="h-10.5 w-full rounded-xl border border-[#D6E6DF] bg-[#FAFDFB] pl-10 pr-4 font-sans text-[13.5px] text-[#111816] placeholder:text-[#9CA3AF] transition-colors focus:border-[#0F8A64] focus:bg-white focus:outline-none disabled:opacity-65"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-password"
                      className="block font-sans text-[12px] font-semibold text-[#1F2937]"
                    >
                      Password
                    </label>
                    <div className="relative mt-1">
                      <Lock
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <input
                        id="demo-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        disabled={isSigningIn}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (notice) setNotice(null);
                        }}
                        placeholder="Enter your password"
                        className="h-10.5 w-full rounded-xl border border-[#D6E6DF] bg-[#FAFDFB] pl-10 pr-10 font-sans text-[13.5px] text-[#111816] placeholder:text-[#9CA3AF] transition-colors focus:border-[#0F8A64] focus:bg-white focus:outline-none disabled:opacity-65"
                      />
                      <button
                        type="button"
                        disabled={isSigningIn}
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#6B7280] hover:text-[#111816] cursor-pointer disabled:opacity-50"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSigningIn}
                    style={{ color: "#FFFFFF" }}
                    className="group flex h-10.5 w-full items-center justify-center gap-2 rounded-full bg-[#0F8A64] px-6 font-sans text-[14.5px] font-semibold !text-white shadow-[0_8px_22px_rgba(15,138,100,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B6E4F] disabled:translate-y-0 disabled:opacity-80 cursor-pointer disabled:cursor-wait"
                  >
                    {isSigningIn ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Signing In...</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In to Dashboard</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </form>

                {/* Refined OR Divider */}
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#E5EAE8]" />
                  <span className="rounded-full bg-[#F4F8F6] px-2.5 py-0.5 font-sans text-[10.5px] font-bold uppercase tracking-widest text-[#6B7280]">
                    OR
                  </span>
                  <div className="h-px flex-1 bg-[#E5EAE8]" />
                </div>

                {/* Quick Demo Access — Primary Visual Focus (5 Roles, 2-Column Balanced Grid) */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-[16px] font-bold text-[#111816]">
                        Explore Without Signing In
                      </h3>
                      <p className="font-sans text-[12.5px] text-[#4B5563]">
                        Choose a role to experience the platform.
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#E8F7F0] px-2.5 py-0.5 font-sans text-[10.5px] font-semibold text-[#0E5A42]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Instant Access
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {DEMO_ROLES.map((role, idx) => {
                      const Icon = role.icon;
                      const isLastFullRow = idx === DEMO_ROLES.length - 1;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          disabled={isSigningIn}
                          onClick={() => handleRoleSelect(role)}
                          className={cn(
                            "group flex h-full items-center gap-3 rounded-2xl border border-[#DCECE4] bg-[#F8FCF9] px-3.5 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64] hover:bg-white hover:shadow-[0_10px_24px_rgba(15,138,100,0.12)] disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer disabled:cursor-wait",
                            isLastFullRow && "sm:col-span-2"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                              role.iconBg
                            )}
                          >
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-heading text-[13.5px] font-bold text-[#111816] group-hover:text-[#0F8A64] transition-colors">
                              {role.label}
                            </p>
                            <p className="truncate font-sans text-[11px] text-[#5B6763]">
                              {role.desc}
                            </p>
                          </div>
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0F8A64]"
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Friendly Graceful Notice */}
                {notice && (
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 rounded-2xl border border-[#CBEAD9] bg-[#EFFAF4] px-4 py-3 text-left">
                    <p className="font-sans text-[12px] leading-relaxed text-[#0E5A42]">
                      {notice}
                    </p>
                    <Link
                      href="/early-access"
                      className="inline-flex shrink-0 items-center gap-1 font-sans text-[12px] font-bold text-[#0F8A64] hover:underline whitespace-nowrap"
                    >
                      <span>Request Early Access</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
