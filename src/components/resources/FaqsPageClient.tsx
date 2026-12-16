"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "@/config/resources-data";
import { cn } from "@/lib/utils";

export function FaqsPageClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesQuery =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="mx-auto w-full max-w-[820px]">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions about setup, AI, fees, or migration..."
          aria-label="Search FAQs"
          className="w-full rounded-full border border-[#E5E7EB] bg-white py-3 pl-11 pr-5 font-sans text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] shadow-[0_4px_16px_rgba(0,0,0,0.03)] focus:border-[#3E897E] focus:outline-none"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer",
              category === cat
                ? "bg-[#1D1D1F] text-white"
                : "border border-[#E5E7EB] bg-white text-[#59595E] hover:bg-[#F5F5F7]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion Card */}
      <div className="mt-8 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] divide-y divide-[#EFEFEF]">
        {filtered.length === 0 ? (
          <div className="p-8 text-center font-sans text-[15px] text-[#59595E]">
            No matching questions found.
          </div>
        ) : (
          filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left font-heading text-[16.5px] font-bold text-[#1D1D1F] cursor-pointer"
                >
                  <div>
                    <span className="block text-[11.5px] font-semibold uppercase tracking-wide text-[#3E897E]">
                      {faq.category}
                    </span>
                    <span className="mt-0.5 block">{faq.q}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                      isOpen
                        ? "bg-[#1D1D1F] text-white"
                        : "bg-[#F5F5F7] text-[#59595E]"
                    )}
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 sm:px-7 pb-5 font-sans text-[15px] leading-relaxed text-[#59595E]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
