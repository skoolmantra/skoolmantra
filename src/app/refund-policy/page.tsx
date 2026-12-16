import type { Metadata } from "next";
import { RefundPolicyClient } from "@/components/legal/RefundPolicyClient";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — SkoolMantra School OS",
  description:
    "Learn how subscription cancellations, refund requests, plan changes and payment concerns are handled for SkoolMantra School OS.",
};

export default function RefundPolicyPage() {
  return <RefundPolicyClient />;
}
