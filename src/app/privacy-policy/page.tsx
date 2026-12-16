import type { Metadata } from "next";
import { PrivacyPolicyClient } from "@/components/legal/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy — SkoolMantra School OS",
  description:
    "Learn how SkoolMantra collects, uses, stores, processes and protects information across SkoolMantra School OS.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
