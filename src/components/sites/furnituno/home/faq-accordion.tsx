"use client";

import React, { useState } from "react";
import type { FaqItem } from "@/types/furnituno";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 border-t border-b border-black/10">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.number} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-display text-[17px] md:text-[18px] font-normal text-[#151311]">
                {item.number}. {item.question}
              </span>
              <span className="w-8 h-8 rounded-full bg-[#f4f2ef] flex items-center justify-center text-[18px] text-[#151311] shrink-0">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="mt-3 pr-10 text-[15px] leading-[1.65] text-[#6f6962]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
