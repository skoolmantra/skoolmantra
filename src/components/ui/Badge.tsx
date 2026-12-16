import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "teal" | "neutral";
}

export function Badge({
  className,
  variant = "teal",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-sans text-xs font-semibold tracking-wide",
        variant === "teal"
          ? "bg-teal-50 text-[#0F766E] border border-teal-100"
          : "bg-neutral-100 text-neutral-700 border border-neutral-200/80",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
