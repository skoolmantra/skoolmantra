import type { Metadata } from "next";
import { LiveDemoClient } from "@/components/demo/LiveDemoClient";

export const metadata: Metadata = {
  title: "Live Demo — SkoolMantra School OS",
  description:
    "Explore SkoolMantra School OS before you get started. Experience how your school's everyday operations work with one connected platform.",
};

export default function DemoPage() {
  return <LiveDemoClient />;
}
