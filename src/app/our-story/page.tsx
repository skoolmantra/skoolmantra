import type { Metadata } from "next";
import { OurStoryClient } from "@/components/our-story/OurStoryClient";

export const metadata: Metadata = {
  title: "Our Story — From Idea to Impact | SkoolMantra",
  description:
    "Every great journey begins with an idea. Read the story of SkoolMantra — from its origin in 2020 to building a complete School OS for Indian schools.",
};

export default function OurStoryPage() {
  return <OurStoryClient />;
}
