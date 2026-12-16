"use client";

import React, { useState } from "react";
import { PricingHero } from "@/components/pricing/PricingHero";
import {
  PricingChoosePlan,
  type BillingCycle,
  type PricingRegion,
} from "@/components/pricing/PricingChoosePlan";
import { PricingCalculator } from "@/components/pricing/PricingCalculator";
import { PricingIncludedSection } from "@/components/pricing/PricingIncludedSection";
import { PricingFaqSection } from "@/components/pricing/PricingFaqSection";

export function PricingPageClient() {
  const [region, setRegion] = useState<PricingRegion>("india");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <div className="w-full bg-white">
      {/* Section 1: Pricing Hero */}
      <PricingHero />

      {/* Section 2: Choose Your Pricing */}
      <PricingChoosePlan
        region={region}
        onRegionChange={setRegion}
        billingCycle={billingCycle}
        onBillingCycleChange={setBillingCycle}
      />

      {/* Section 3: Interactive Pricing Calculator */}
      <PricingCalculator region={region} billingCycle={billingCycle} />

      {/* Section 4: What's Included at No Extra Cost */}
      <PricingIncludedSection />

      {/* Section 5: Frequently Asked Questions */}
      <PricingFaqSection />
    </div>
  );
}
