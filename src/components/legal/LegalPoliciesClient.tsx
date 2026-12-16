"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PrivacyPolicyClient } from "@/components/legal/PrivacyPolicyClient";
import { DataSecurityClient } from "@/components/legal/DataSecurityClient";
import { TermsConditionsClient } from "@/components/legal/TermsConditionsClient";
import { RefundPolicyClient } from "@/components/legal/RefundPolicyClient";
import { type LegalTab } from "@/components/legal/LegalTabNav";

function parseTab(raw: string | null): LegalTab {
  if (
    raw === "privacy" ||
    raw === "security" ||
    raw === "terms" ||
    raw === "refund"
  ) {
    return raw;
  }
  return "privacy";
}

export function LegalPoliciesClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<LegalTab>(() =>
    parseTab(searchParams.get("tab"))
  );

  useEffect(() => {
    setActiveTab(parseTab(searchParams.get("tab")));
  }, [searchParams]);

  const handleTabChange = (tab: LegalTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    router.push(`/legal?tab=${tab}`, { scroll: false });
  };

  return (
    <div key={activeTab} role="tabpanel" className="w-full bg-white">
      {activeTab === "privacy" && (
        <PrivacyPolicyClient onSelectTab={handleTabChange} />
      )}
      {activeTab === "security" && (
        <DataSecurityClient onSelectTab={handleTabChange} />
      )}
      {activeTab === "terms" && (
        <TermsConditionsClient onSelectTab={handleTabChange} />
      )}
      {activeTab === "refund" && (
        <RefundPolicyClient onSelectTab={handleTabChange} />
      )}
    </div>
  );
}
