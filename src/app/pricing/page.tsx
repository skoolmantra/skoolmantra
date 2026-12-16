import type { Metadata } from "next";
import { PricingPageClient } from "@/components/pricing/PricingPageClient";

export const metadata: Metadata = {
  title: "School ERP Pricing — Simple, Transparent Plans | SkoolMantra",
  description:
    "Compare SkoolMantra Lite, Standard, Premium, and Custom school plans.",
};

export default function PricingPage() {
  return <PricingPageClient />;
}
