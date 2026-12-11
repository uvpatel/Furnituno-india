"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/furnituno-data";
import { ProductCard } from "./product-card";
import { ArrowUpRightIcon, SearchIcon } from "./icons";

export function CatalogBrowser({
  initialCategory = "all",
  initialQuery = "",
  showCategoryGrid = true,
}: {
  initialCategory?: string;
  initialQuery?: string;
  showCategoryGrid?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  const filterChips = [
    { slug: "all", name: "All" },
    ...CATEGORIES.slice(0, 10).map((c) => ({ slug: c.slug, name: c.name })),
  ];

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "all" || p.categorySlug === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-16">
      {showCategoryGrid && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={cat.route} className="group block">
                <div className="overflow-hidden rounded-[20px] bg-[#f4f2ef] aspect-[4/3]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-[22px] font-normal text-[#151311]">
                      {cat.name}
                    </h2>
                    <span className="text-[13px] text-[#6f6962]">{cat.tagline}</span>
                  </div>
                  <p className="text-[14px] leading-[1.55] text-[#6f6962] line-clamp-2">
                    {cat.description}
                  </p>
                  <span className="pt-1 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#151311]">
                    <span>Explore {cat.name}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Filterable Product Catalog */}
      <div className="space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-black/10 pt-10">
          <div className="flex flex-wrap items-center gap-2">
            {filterChips.map((chip) => {
              const active = selectedCategory === chip.slug;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => setSelectedCategory(chip.slug)}
                  className={`h-9 rounded-full px-4 text-[13px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#151311] text-white"
                      : "bg-[#f4f2ef] text-[#151311] hover:bg-[#ece6de]"
                  }`}
                >
                  {chip.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 h-10 w-full lg:w-[260px] rounded-full bg-[#f4f2ef] px-4">
            <SearchIcon className="w-4 h-4 text-[#6f6962] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search furniture"
              aria-label="Filter furniture"
              className="w-full bg-transparent text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:outline-none"
            />
          </div>
        </div>

        <p className="text-[13px] text-[#6f6962]">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[20px] bg-[#f4f2ef] py-14 px-6 text-center">
            <p className="text-[15px] text-[#6f6962]">
              No matching pieces found. Try clearing your filter or contacting our studio for bespoke orders.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
