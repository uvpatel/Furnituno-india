"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ProductItem } from "@/types/furnituno";
import { useStore } from "./store-provider";
import { ProductCard } from "./product-card";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HeartIcon,
  ServiceGlyph,
} from "./icons";

export function ProductDetailClient({
  product,
  related,
  prevProduct,
  nextProduct,
}: {
  product: ProductItem;
  related: ProductItem[];
  prevProduct?: ProductItem;
  nextProduct?: ProductItem;
}) {
  const router = useRouter();
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<string>(
    product.swatches[0]?.name ?? "Custom Studio Finish"
  );
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState<string>("Materials");

  const saved = isWishlisted(product.slug);
  const slides = product.gallery;

  const accordions = [
    { title: "Materials", body: product.materials },
    { title: "Craftsmanship", body: product.craftsmanship },
    { title: "Sourcing & Delivery", body: product.sourcing },
  ];

  const handleRequestQuote = () => {
    addToBag(product, selectedFinish, qty);
    router.push("/checkout");
  };

  return (
    <div className="bp-container py-8 md:py-12 space-y-16">
      {/* Breadcrumb */}
      <nav className="text-[13px] text-[#6f6962] flex items-center gap-2">
        <Link href="/collections" className="hover:text-[#151311]">
          Collections
        </Link>
        <span>›</span>
        <Link
          href={`/${product.categorySlug}`}
          className="hover:text-[#151311]"
        >
          {product.category}
        </Link>
      </nav>

      {/* Top Two-Column Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="relative overflow-hidden rounded-[20px] bg-[#f4f2ef] aspect-[4/4.3]">
            <img
              src={slides[slideIdx]}
              alt={`${product.name} view ${slideIdx + 1}`}
              className="h-full w-full object-contain p-6 sm:p-10"
            />
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + slides.length) % slides.length)
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#151311] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#151311] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View image ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? "w-5 bg-[#151311]" : "w-1.5 bg-[#151311]/25"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 max-w-[340px]">
            {slides.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`aspect-square overflow-hidden rounded-[12px] bg-[#f4f2ef] p-1.5 cursor-pointer transition-all ${
                  idx === slideIdx ? "ring-2 ring-[#151311]" : "opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover rounded-[8px]"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Info & Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <p className="text-[13px] text-[#6f6962]">{product.category}</p>
            <h1 className="font-display text-[36px] md:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#151311]">
              {product.name}
            </h1>
            <p className="text-[15px] font-medium text-[#151311]">
              Made to order · Bespoke dimensions &amp; finishes
            </p>
            <p className="text-[15px] leading-[1.6] text-[#6f6962] pt-1">
              {product.shortDescription}
            </p>
          </div>

          {/* Swatch Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#6f6962]">
                Finish: <span className="text-[#151311] font-medium">{selectedFinish}</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.swatches.map((sw) => {
                const active = selectedFinish === sw.name;
                return (
                  <button
                    key={sw.name}
                    type="button"
                    aria-label={sw.name}
                    title={sw.name}
                    onClick={() => setSelectedFinish(sw.name)}
                    className={`w-8 h-8 rounded-full border cursor-pointer transition-transform ${
                      active
                        ? "ring-2 ring-[#151311] ring-offset-2 scale-105"
                        : "border-black/15 hover:scale-105"
                    }`}
                    style={{ backgroundColor: sw.color }}
                  />
                );
              })}
            </div>
          </div>

          {/* Quantity + Bag CTAs */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-between h-12 px-4 rounded-full bg-[#f4f2ef] w-[120px] shrink-0">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-[18px] text-[#6f6962] hover:text-[#151311] cursor-pointer"
                >
                  −
                </button>
                <span className="text-[15px] font-medium text-[#151311]">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="text-[18px] text-[#6f6962] hover:text-[#151311] cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToBag(product, selectedFinish, qty)}
                className="flex-1 h-12 rounded-full bg-[#151311] text-white text-[15px] font-medium hover:opacity-85 transition-opacity cursor-pointer"
              >
                Add to bag
              </button>
            </div>

            <button
              type="button"
              onClick={handleRequestQuote}
              className="w-full h-12 rounded-full bg-[#eeeae5] text-[#151311] text-[15px] font-medium hover:bg-[#ece6de] transition-colors cursor-pointer"
            >
              Request bespoke quote
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              className="inline-flex items-center gap-2 text-[14px] text-[#151311] hover:opacity-70 pt-1 cursor-pointer"
            >
              <HeartIcon filled={saved} className="w-4 h-4" />
              <span>{saved ? "Saved to wishlist" : "Save for later"}</span>
            </button>
          </div>

          {/* Guarantees */}
          <div className="space-y-3 border-t border-black/10 pt-5 text-[14px] text-[#6f6962]">
            <div className="flex items-center gap-3">
              <ServiceGlyph type="bespoke" className="w-4 h-4 text-[#151311] shrink-0" />
              <span>Custom materials, finishes, and dimensions tailored to your space</span>
            </div>
            <div className="flex items-center gap-3">
              <ServiceGlyph type="sourcing" className="w-4 h-4 text-[#151311] shrink-0" />
              <span>Curated global sourcing &amp; doorstep delivery across India</span>
            </div>
            <div className="flex items-center gap-3">
              <ServiceGlyph type="turnkey" className="w-4 h-4 text-[#151311] shrink-0" />
              <span>Turnkey coordination for residential, hotel &amp; commercial projects</span>
            </div>
          </div>

          {/* Accordions */}
          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {accordions.map((acc) => {
              const isOpen = openAcc === acc.title;
              return (
                <div key={acc.title} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenAcc(isOpen ? "" : acc.title)}
                    className="flex w-full items-center justify-between text-left text-[15px] font-medium text-[#151311] cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <span className="text-[18px] text-[#6f6962]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#6f6962]">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* About this piece & Specification card */}
      <div className="rounded-[24px] bg-[#f4f2ef] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-[13px] font-medium text-[#151311]">About this piece</p>
          <p className="text-[15px] leading-[1.7] text-[#6f6962]">{product.about}</p>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <p className="text-[13px] font-medium text-[#151311]">Specification</p>
          <dl className="divide-y divide-black/10 text-[14px]">
            <div className="py-3 grid grid-cols-3 gap-4">
              <dt className="text-[#6f6962]">Material</dt>
              <dd className="col-span-2 text-[#151311] font-medium">{product.materials}</dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-4">
              <dt className="text-[#6f6962]">Finish</dt>
              <dd className="col-span-2 text-[#151311] font-medium">{selectedFinish}</dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-4">
              <dt className="text-[#6f6962]">Category</dt>
              <dd className="col-span-2 text-[#151311] font-medium">{product.category}</dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-4">
              <dt className="text-[#6f6962]">Customization</dt>
              <dd className="col-span-2 text-[#151311] font-medium">{product.customization}</dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-4">
              <dt className="text-[#6f6962]">Studio</dt>
              <dd className="col-span-2 text-[#151311] font-medium">{product.origin}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Products */}
      <div className="space-y-7">
        <h2 className="font-display text-[30px] font-normal text-[#151311]">
          You may also like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="border-t border-black/10 pt-6 flex items-center justify-between text-[14px] text-[#151311]">
        {prevProduct ? (
          <Link href={`/products/${prevProduct.slug}`} className="hover:opacity-70">
            ‹ {prevProduct.name}
          </Link>
        ) : (
          <span />
        )}
        {nextProduct ? (
          <Link href={`/products/${nextProduct.slug}`} className="hover:opacity-70">
            {nextProduct.name} ›
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
