import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us — Real People. Real Support. | SkoolMantra",
  description:
    "Have a question or need help? Talk to a real person at SkoolMantra via phone, live chat, or email at hello@skoolmantra.com.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
