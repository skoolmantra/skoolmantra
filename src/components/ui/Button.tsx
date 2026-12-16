import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "teal" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const VARIANT_CLASSES = {
  teal: "bg-[#0F766E] text-white hover:bg-[#115E59] active:bg-[#134E4A] shadow-xs",
  dark: "bg-[#000000] text-white hover:bg-neutral-800 active:bg-neutral-900 shadow-xs",
  outline:
    "border border-neutral-300 bg-white text-[#1D1D1F] hover:bg-neutral-50 hover:border-neutral-400",
  ghost:
    "bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-[#1D1D1F]",
};

const SIZE_CLASSES = {
  sm: "h-9 px-4 text-[13.5px]",
  md: "h-11 px-6 text-[14px]",
  lg: "h-12 px-8 text-[15px]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "teal", size = "md", children, disabled, ...props },
    ref
  ) => (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-colors duration-150 select-none cursor-pointer",
        "focus-visible:outline-2 focus-visible:outline-[#0F766E] focus-visible:outline-offset-2",
        "disabled:opacity-50 disabled:pointer-events-none",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);

Button.displayName = "Button";
