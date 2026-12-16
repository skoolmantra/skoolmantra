import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "white" | "surface" | "teal";
}

const VARIANT_CLASSES = {
  white: "bg-white border border-[#E5E5EA] shadow-xs",
  surface: "bg-[#F5F5F7] border border-[#E5E5EA]",
  teal: "bg-[#F0FDFA] border border-teal-100",
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "white", children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("rounded-3xl p-6 sm:p-7", VARIANT_CLASSES[variant], className)}
      {...props}
    >
      {children}
    </div>
  )
);

Card.displayName = "Card";
