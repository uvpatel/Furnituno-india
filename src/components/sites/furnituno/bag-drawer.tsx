"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useStore } from "./store-provider";
import { ArrowRightIcon, CloseIcon } from "./icons";

export function BagDrawer() {
  const { bag, bagOpen, setBagOpen, updateBagQty, removeFromBag } = useStore();
  const totalCount = bag.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBagOpen(false);
    };
    if (bagOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bagOpen, setBagOpen]);

  if (!bagOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Your bag">
      <div
        className="fixed inset-0 bg-[#151311]/45 backdrop-blur-[2px] bp-modal-backdrop"
        onClick={() => setBagOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-7 pt-6 pb-4">
          <h2 className="font-display text-[24px] font-normal text-[#151311]">Your bag</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setBagOpen(false)}
            className="w-9 h-9 rounded-full bg-[#f4f2ef] flex items-center justify-center text-[#151311] hover:bg-[#ece6de] transition-colors cursor-pointer"
          >
            <CloseIcon className="w-3 h-3" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-7 py-2">
          {bag.length === 0 ? (
            <div className="rounded-[16px] bg-[#f4f2ef] py-12 px-6 text-center">
              <p className="text-[15px] text-[#6f6962]">Your bag is empty.</p>
              <Link
                href="/collections"
                onClick={() => setBagOpen(false)}
                className="mt-3 inline-block text-[14px] font-medium text-[#151311] underline underline-offset-4"
              >
                Explore our furniture range
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {bag.map((item) => (
                <div
                  key={`${item.slug}-${item.finish}`}
                  className="flex gap-4 rounded-[16px] bg-[#f4f2ef] p-3.5"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setBagOpen(false)}
                    className="w-20 h-20 rounded-xl bg-white overflow-hidden shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setBagOpen(false)}
                          className="text-[15px] font-medium text-[#151311] truncate"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromBag(item.slug, item.finish)}
                          className="text-[12px] text-[#6f6962] hover:text-[#151311] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-[12px] text-[#6f6962]">
                        {item.category} · {item.finish}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full bg-white px-2 h-7 gap-3 text-[13px]">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.slug, item.finish, -1)}
                          aria-label="Decrease quantity"
                          className="text-[#6f6962] hover:text-[#151311] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-medium text-[#151311]">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.slug, item.finish, 1)}
                          aria-label="Increase quantity"
                          className="text-[#6f6962] hover:text-[#151311] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[12px] font-medium text-[#151311]">Bespoke</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-black/8 px-7 py-6 space-y-4">
          <div className="flex items-center justify-between text-[15px]">
            <span className="text-[#6f6962]">Selected pieces</span>
            <span className="font-medium text-[#151311]">{totalCount}</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <Link
              href="/checkout"
              onClick={() => setBagOpen(false)}
              className={`h-12 rounded-full flex items-center justify-center gap-2 text-[15px] font-medium transition-opacity ${
                bag.length > 0
                  ? "bg-[#151311] text-white hover:opacity-90"
                  : "bg-[#f4f2ef] text-[#6f6962] pointer-events-none"
              }`}
            >
              <span>Request quote</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/cart"
              onClick={() => setBagOpen(false)}
              className="text-center text-[13px] text-[#6f6962] hover:text-[#151311]"
            >
              View full selection bag
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
