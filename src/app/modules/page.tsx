import type { Metadata } from "next";
import { ModulesPageClient } from "@/components/modules/ModulesPageClient";

export const metadata: Metadata = {
  title: "School Management Modules — All in One Place | SkoolMantra",
  description:
    "Everything your school needs to teach, manage and grow — connected in one place.",
};

export default function ModulesPage() {
  return <ModulesPageClient />;
}
