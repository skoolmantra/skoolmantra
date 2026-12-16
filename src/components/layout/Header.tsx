"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Play, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"
        stroke="#269B83"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <line
        x1="4"
        y1="7"
        x2="20"
        y2="7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1="4"
        y1="12"
        x2="20"
        y2="12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1="4"
        y1="17"
        x2="20"
        y2="17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CENTER_NAV_ITEMS = [
  { label: "Modules", href: "/modules" },
  { label: "AI", href: "/ai", hasSparkle: true },
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers", badge: "Hiring" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isRouteActive = (href: string) =>
    pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));

  return (
    <div className="sticky top-0 z-50 w-full">
      <header
        className={cn(
          "w-full border-b transition-all duration-250 ease-out",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-[#DCEAE4] shadow-[0_8px_28px_rgba(0,42,32,0.07)]"
            : "bg-white border-[#EAEAEA] shadow-[0_1px_10px_rgba(0,0,0,0.025)]"
        )}
      >
        <div className="mx-auto flex h-[70px] lg:h-[82px] w-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-[5%]">
          {/* LEFT — Brand Logo */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#269B83]"
            aria-label="SkoolMantra Home"
          >
            <BrandMark className="h-6 w-6 sm:h-[27px] sm:w-[27px]" />
            <span className="font-heading text-[23px] sm:text-[25px] font-bold tracking-[-0.025em] text-[#202124]">
              SkoolMantra
            </span>
          </Link>

          {/* CENTER — Navigation Menu */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {CENTER_NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 font-sans text-[15.5px] xl:text-[16px] transition-colors duration-150 whitespace-nowrap rounded-lg px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#269B83]",
                    isActive
                      ? "font-semibold text-[#0F8A64]"
                      : "font-medium text-[#202124] hover:text-[#0F8A64]"
                  )}
                >
                  {item.hasSparkle && (
                    <Sparkles
                      className="h-4 w-4 text-[#0F8A64]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-0.5 rounded-full bg-[#E8F5F1] px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#176D5D]">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-1 h-[2px] rounded-full bg-[#0F8A64]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT — See Live Demo */}
          <div className="hidden lg:flex shrink-0 items-center">
            <Link
              href="/demo"
              className="group inline-flex h-10 xl:h-[42px] items-center gap-2 rounded-full border-[1.5px] border-[#0F8A64]/65 bg-[#E8F6F0]/75 px-4 xl:px-5 font-sans text-[14px] font-semibold text-[#0B4E3B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F8A64] hover:bg-[#DFF3EA] hover:shadow-[0_6px_18px_rgba(15,138,100,0.16)] whitespace-nowrap"
            >
              <Play
                className="h-3.5 w-3.5 text-[#0F8A64] transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>See Live Demo</span>
            </Link>
          </div>

          {/* MOBILE — Hamburger Button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#202124] transition-colors hover:border-[#E5EAE8] hover:bg-[#F5FBF8] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-b border-[#DCEAE4] bg-white/98 backdrop-blur-md shadow-[0_14px_34px_rgba(0,42,32,0.09)] max-h-[82vh] overflow-y-auto"
        >
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 py-5 space-y-5">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1"
            >
              {CENTER_NAV_ITEMS.map((item) => {
                const isActive = isRouteActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 font-sans text-[15.5px] transition-colors",
                      isActive
                        ? "bg-[#E8F6F0] font-semibold text-[#0F8A64]"
                        : "font-medium text-[#202124] hover:bg-[#F5FBF8] hover:text-[#0F8A64]"
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      {item.hasSparkle && (
                        <Sparkles
                          className="h-4 w-4 text-[#0F8A64]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[#E8F5F1] px-2.5 py-0.5 text-[11px] font-semibold text-[#176D5D]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-[#EAEAEA] pt-4">
              <Link
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0F8A64]/65 bg-[#E8F6F0]/75 px-5 font-sans text-[14.5px] font-semibold text-[#0B4E3B] transition-colors hover:bg-[#DFF3EA]"
              >
                <Play className="h-3.5 w-3.5 text-[#0F8A64]" aria-hidden="true" />
                <span>See Live Demo</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
