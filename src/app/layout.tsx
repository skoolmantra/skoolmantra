import type { Metadata } from "next";
import { fontVariables } from "@/styles/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SkoolMantra — The Complete OS for Schools",
    template: "%s | SkoolMantra",
  },
  description:
    "All-in-one, AI-powered school management platform built for Indian schools.",
  openGraph: {
    title: "SkoolMantra — The Complete OS for Schools",
    description:
      "All-in-one, AI-powered school management platform built for Indian schools.",
    siteName: "SkoolMantra",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkoolMantra — The Complete OS for Schools",
    description:
      "All-in-one, AI-powered school management platform built for Indian schools.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#1D1D1F] selection:bg-teal-500/15 selection:text-[#1D1D1F]">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
