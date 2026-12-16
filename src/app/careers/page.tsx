import type { Metadata } from "next";
import { CareersPageClient } from "@/components/careers/CareersPageClient";

export const metadata: Metadata = {
  title: "Careers at SkoolMantra — Build Something That Matters",
  description:
    "Join us in building technology that makes school management smarter, simpler and better.",
};

export default function CareersPage() {
  return <CareersPageClient />;
}
