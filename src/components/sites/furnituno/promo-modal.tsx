"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BRAND, HERO_ASSETS } from "@/lib/furnituno-data";
import { useStore } from "./store-provider";
import { CloseIcon } from "./icons";

export function PromoModal() {
  const { promoOpen, setPromoOpen } = useStore();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPromoOpen(false);
    };
    if (promoOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [promoOpen, setPromoOpen]);

  if (!promoOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.phone);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={BRAND.closingHeading}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#151311]/60 backdrop-blur-[3px] bp-modal-backdrop"
      onClick={() => setPromoOpen(false)}
    >
      <div
        className="relative flex flex-col sm:flex-row w-full max-w-[760px] max-h-[88vh] overflow-hidden bg-white rounded-[20px] shadow-[0_2px_6px_rgba(110,80,50,0.05),0_24px_64px_rgba(21,19,17,0.18)] bp-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-44 sm:h-auto sm:w-[44%] shrink-0 bg-[#ece6de] bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_ASSETS.modalImage})` }}
        />

        <div className="flex-1 flex flex-col gap-3.5 p-7 sm:p-10 min-w-0 overflow-y-auto">
          <div className="text-[14px] font-medium tracking-[0.01em] text-[#6f6962]">
            Welcome to {BRAND.fullName}
          </div>
          <h2 className="font-display text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311]">
            {BRAND.closingHeading}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#6f6962]">
            Bespoke Indian craftsmanship, international furniture sourcing, and turnkey coordination for homes, hotels, and commercial spaces.
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-1 flex items-center justify-between gap-3 py-3 pl-[18px] pr-3 bg-[#f4f2ef] rounded-[12px] cursor-pointer text-left"
          >
            <span className="font-display text-[16px] font-medium tracking-[0.02em] text-[#151311]">
              {BRAND.phone}
            </span>
            <span className="inline-flex items-center h-[30px] px-3 rounded-full bg-white text-[13px] font-medium text-[#6f6962] whitespace-nowrap">
              {copied ? "Copied" : "Tap to copy"}
            </span>
          </button>

          <Link
            href="/contacts"
            onClick={() => setPromoOpen(false)}
            className="mt-1.5 flex items-center justify-center h-[52px] px-6 rounded-full bg-[#151311] text-white text-[15px] font-medium tracking-[0.01em] hover:opacity-85 transition-opacity"
          >
            Get in Touch for Bespoke Furniture
          </Link>
        </div>

        <button
          type="button"
          aria-label="Close"
          onClick={() => setPromoOpen(false)}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#f4f2ef] flex items-center justify-center text-[#151311] hover:bg-[#ece6de] transition-colors cursor-pointer"
        >
          <CloseIcon className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
