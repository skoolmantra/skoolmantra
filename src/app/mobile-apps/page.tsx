import type { Metadata } from "next";
import { MobileAppsPageClient } from "@/components/mobile-apps/MobileAppsPageClient";

export const metadata: Metadata = {
  title: "SkoolMantra Mobile App — Your School. Right in Your Pocket.",
  description:
    "The SkoolMantra mobile app brings students, parents, teachers, administrators and drivers together in one place. Coming soon on Android & iOS.",
};

export default function MobileAppsPage() {
  return <MobileAppsPageClient />;
}
