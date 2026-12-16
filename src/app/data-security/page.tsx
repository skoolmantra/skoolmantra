import type { Metadata } from "next";
import { DataSecurityClient } from "@/components/legal/DataSecurityClient";

export const metadata: Metadata = {
  title: "Data Security — SkoolMantra School OS",
  description:
    "Your School's Data. Protected with Care. Learn about SkoolMantra School OS data protection approach, security practices, access management and shared responsibilities.",
};

export default function DataSecurityPage() {
  return <DataSecurityClient />;
}
