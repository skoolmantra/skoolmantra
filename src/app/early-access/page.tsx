import type { Metadata } from "next";
import { EarlyAccessLandingClient } from "@/components/early-access/EarlyAccessLandingClient";

export const metadata: Metadata = {
  title: "Request Early Access — School OS | SkoolMantra",
  description:
    "Be among the first to experience a smarter school. Request free Early Access to SkoolMantra School OS.",
};

export default function EarlyAccessPage() {
  return <EarlyAccessLandingClient />;
}
