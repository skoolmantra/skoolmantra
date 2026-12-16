import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About SkoolMantra — Modern School Management Software",
  description:
    "Indian schools deserve better software. So we're building it in India, for how schools here really work.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
