"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import type { ProductItem } from "@/types/furnituno";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "../icons";

export function FreshPicksCarousel({ items }: { items: ProductItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.35);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setProgress(1);
      return;
    }
    setProgress(Math.max(0.15, Math.min(1, 0.25 + (el.scrollLeft / max) * 0.75)));
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section className="bp-container py-16 md:py-24">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
            Our Product Range
          </h2>
        </div>
        <Link
          href="/collections"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#151311] px-5 text-[14px] text-white hover:opacity-85 transition-opacity shrink-0"
        >
          <span>Discover More</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="bp-scrollbar-none flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
      >
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/products/${item.slug}`}
            className="group snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-[calc(25%-15px)] flex flex-col"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#f4f2ef]">
              <img
                src={item.hoverImage}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <span className="text-[13px] text-[#6f6962]">{item.category}</span>
              <span className="text-[13px] font-medium text-[#151311]">Bespoke</span>
            </div>
            <h3 className="mt-0.5 text-[15px] font-medium text-[#151311] group-hover:opacity-75 transition-opacity">
              {item.name}
            </h3>
          </Link>
        ))}
      </div>

      {/* Progress bar + Prev/Next */}
      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="relative h-[2px] flex-1 bg-black/10 overflow-hidden rounded-full">
          <div
            className="absolute inset-y-0 left-0 bg-[#151311] transition-all duration-300"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
            className="w-10 h-10 rounded-full bg-[#f4f2ef] text-[#151311] flex items-center justify-center hover:bg-[#ece6de] transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByCard(1)}
            className="w-10 h-10 rounded-full bg-[#151311] text-white flex items-center justify-center hover:opacity-85 transition-opacity cursor-pointer"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
