import React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "md" | "lg" | "xl" | "2xl";
}

const SIZE_CLASSES = {
  md: "max-w-3xl",
  lg: "max-w-5xl",
  xl: "max-w-[1200px]",
  "2xl": "max-w-[1360px]",
};

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "2xl", children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-10",
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);

Container.displayName = "Container";
