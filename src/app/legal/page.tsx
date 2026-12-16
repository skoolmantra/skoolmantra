import React, { Suspense } from "react";
import { redirect } from "next/navigation";

async function LegalTabRedirect({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;

  switch (tab) {
    case "security":
      redirect("/data-security");
    case "terms":
      redirect("/terms-and-conditions");
    case "refund":
      redirect("/refund-policy");
    case "privacy":
    default:
      redirect("/privacy-policy");
  }

  return null;
}

export default function LegalRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-[40vh] w-full bg-white" />}>
      <LegalTabRedirect searchParams={searchParams} />
    </Suspense>
  );
}
