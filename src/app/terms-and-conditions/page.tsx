import type { Metadata } from "next";
import { TermsConditionsClient } from "@/components/legal/TermsConditionsClient";

export const metadata: Metadata = {
  title: "Terms & Conditions — SkoolMantra School OS",
  description:
    "Read the Terms & Conditions governing access to and use of SkoolMantra School OS and related services.",
};

export default function TermsAndConditionsPage() {
  return <TermsConditionsClient />;
}
