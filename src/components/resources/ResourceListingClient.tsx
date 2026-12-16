"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { ResourceItem } from "@/config/resources-data";
import { cn } from "@/lib/utils";

interface ResourceListingClientProps {
  items: ResourceItem[];
  basePath: string;
  ctaLabel?: string;
  pageSize?: number;
}

export function ResourceListingClient({
  items,
  basePath,
  ctaLabel = "Read more",
  pageSize = 6,
}: ResourceListingClientProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category)));
    return ["All", ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div>
      {/* Search + Category Filter Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setPage(1);
              }}
              className={cn(
                "rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer",
                activeCategory === cat
                  ? "bg-[#1D1D1F] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#59595E] hover:bg-[#F5F5F7]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-[280px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search..."
            aria-label="Search resources"
            className="w-full rounded-full border border-[#E5E7EB] bg-white py-2 pl-10 pr-4 font-sans text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#3E897E] focus:outline-none"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {paginated.length === 0 ? (
        <div className="mt-10 rounded-[24px] border border-[#E5E7EB] bg-white p-10 text-center">
          <p className="font-sans text-[15px] text-[#59595E]">
            No matching items found. Try clearing your search or selecting All.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((item) => (
            <Link
              key={item.slug}
              href={`${basePath}/${item.slug}`}
              className="group flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all hover:border-[#3E897E]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[11.5px] font-semibold text-[#2F7A6F]">
                    {item.category}
                  </span>
                  <span className="font-sans text-[12px] text-[#86868B]">
                    {item.readTime ?? item.dateLabel}
                  </span>
                </div>

                {/* Aspect-preserved media placeholder */}
                <div className="mt-4 flex aspect-[16/9] w-full items-center justify-center rounded-[16px] border border-dashed border-[#D2D2D7] bg-[#F5F5F7] px-4 text-center">
                  <span className="font-sans text-[12px] text-[#6E6E73]">
                    {item.mediaPlaceholder}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-[20px] font-bold leading-snug tracking-[-0.015em] text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#59595E]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-[13.5px] font-medium text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>
          <span className="px-3 font-sans text-[13.5px] text-[#59595E]">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-[13.5px] font-medium text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
