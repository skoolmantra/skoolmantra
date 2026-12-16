/**
 * SKOOLMANTRA DESIGN SYSTEM TOKENS (Fresh Rebuild — Phase 2)
 *
 * Calibrated to match the audited Inkwelly Apple-inspired visual system
 * with WCAG AA verified contrast ratios.
 */

export const tokens = {
  colors: {
    canvas: "#FFFFFF",
    surface: "#F5F5F7",
    surfaceSubtle: "#F9FAFB",
    ink: "#1D1D1F",
    inkSecondary: "#6E6E73",
    inkMuted: "#59595E",
    border: "#E5E5EA",
    borderSubtle: "#ECEEF2",
    accentTeal: "#0F766E",       // 5.42:1 WCAG AA on #FFFFFF
    accentTealHover: "#115E59",  // 7.60:1 WCAG AAA on #FFFFFF
    accentTealLight: "#F0FDFA",
    pillActiveBg: "#F3F3F3",
    pillDarkBg: "#000000",
  },
  fonts: {
    heading: "var(--font-mukta), -apple-system, BlinkMacSystemFont, sans-serif",
    sans: "var(--font-geist), -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace",
  },
  containers: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1200px",
    "2xl": "1360px",
  },
  radii: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    "2xl": "24px",
    full: "9999px",
  },
  transitions: {
    fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
    smooth: "240ms cubic-bezier(0.16, 1, 0.3, 1)",
  },
} as const;
