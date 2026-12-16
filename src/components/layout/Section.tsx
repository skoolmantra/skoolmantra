import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: "white" | "surface" | "subtle";
  spacing?: "compact" | "normal" | "spacious";
}

const SURFACE_CLASSES = {
  white: "bg-white",
  surface: "bg-[#F5F5F7]",
  subtle: "bg-[#F9FAFB]",
};

const SPACING_CLASSES = {
  compact: "py-12 sm:py-16",
  normal: "py-16 sm:py-20 lg:py-24",
  spacious: "py-20 sm:py-24 lg:py-32",
};

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    { className, surface = "white", spacing = "normal", children, ...props },
    ref
  ) => (
    <section
      ref={ref}
      className={cn(
        "relative w-full overflow-x-clip",
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
);

Section.displayName = "Section";
