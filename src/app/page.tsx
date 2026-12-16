import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { CampusTourClient } from "@/components/campus-tour/CampusTourClient";
import { HomeConnectedEcosystem } from "@/components/home/HomeConnectedEcosystem";
import { HomeMobileAppsShowcase } from "@/components/home/HomeMobileAppsShowcase";
import { HomeAiAssistantSection } from "@/components/home/HomeAiAssistantSection";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";

export const metadata: Metadata = {
  title: "SkoolMantra — One School. Everything Connected.",
  description:
    "The Complete School Operating System. From admissions and academics to finance, communication and everyday operations — bring your entire school together on one intelligent platform.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CampusTourClient />
      <HomeConnectedEcosystem />
      <HomeMobileAppsShowcase />
      <HomeAiAssistantSection />
      <HomeFinalCta />
      <HomeFaqSection />
    </>
  );
}
