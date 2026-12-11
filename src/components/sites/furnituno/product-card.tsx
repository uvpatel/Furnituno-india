"use client";

import React from "react";
import Link from "next/link";
import type { ProductItem } from "@/types/furnituno";
import { useStore } from "./store-provider";
import { HeartIcon } from "./icons";

export function ProductCard({
  product,
  compact = false,
}: {
  product: ProductItem;
  compact?: boolean;
}) {
  const { isWishlisted, toggleWishlist, addToBag } = useStore();
  const saved = isWishlisted(product.slug);

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-[#f4f2ef]">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={product.name}
        >
          <img
            src={product.studioImage}
            alt={product.name}
            className="h-full w-full object-contain p-4 transition-opacity duration-300 group-hover:opacity-0"
          />
          <img
            src={product.hoverImage}
            alt={`${product.name} in interior`}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </Link>

        {/* Top-left badge */}
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[12px] font-normal text-[#151311] shadow-[0_2px_6px_rgba(21,19,17,0.06)]">
            {product.badge}
          </span>
        )}

        {/* Top-right heart */}
        <button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          onClick={() => toggleWishlist(product.slug)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center text-[#151311] shadow-[0_2px_8px_rgba(21,19,17,0.08)] transition-transform hover:scale-105 cursor-pointer"
        >
          <HeartIcon filled={saved} className="w-4 h-4" />
        </button>

        {/* Bottom hover "Add to bag" pill */}
        {!compact && (
          <button
            type="button"
            onClick={() => addToBag(product)}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 rounded-full bg-[#151311] text-white px-4 py-2 text-[13px] font-medium whitespace-nowrap shadow-md cursor-pointer"
          >
            Add to bag
          </button>
        )}
      </div>

      {/* Text meta below */}
      <Link href={`/products/${product.slug}`} className="mt-3 block space-y-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-[15px] font-medium text-[#151311] leading-snug group-hover:opacity-75 transition-opacity">
            {product.name}
          </h3>
        </div>
        <p className="text-[13px] text-[#6f6962]">{product.category}</p>
        <p className="text-[13px] font-medium text-[#151311] pt-0.5">Made to order</p>
      </Link>
    </div>
  );
}
