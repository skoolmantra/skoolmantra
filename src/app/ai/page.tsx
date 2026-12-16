import type { Metadata } from "next";
import { AiPageClient } from "@/components/ai/AiPageClient";

export const metadata: Metadata = {
  title: "SkoolMantra AI — Your School. One AI. Endless Possibilities.",
  description:
    "A smarter way to manage school operations is coming. SkoolMantra AI will help schools get answers, generate reports and simplify everyday tasks through natural language.",
};

export default function AiPage() {
  return <AiPageClient />;
}
