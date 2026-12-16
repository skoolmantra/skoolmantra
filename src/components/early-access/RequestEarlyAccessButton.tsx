"use client";

import React from "react";
import Link from "next/link";

interface RequestEarlyAccessButtonProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  onBeforeOpen?: () => void;
}

export function RequestEarlyAccessButton({
  className,
  style,
  children,
  onBeforeOpen,
}: RequestEarlyAccessButtonProps) {
  return (
    <Link
      href="/early-access"
      onClick={() => onBeforeOpen?.()}
      style={style}
      className={className}
    >
      {children ?? "Request Early Access"}
    </Link>
  );
}
