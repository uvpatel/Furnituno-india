"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/furnituno-data";
import { useStore } from "@/components/sites/furnituno/store-provider";
import { ProductCard } from "@/components/sites/furnituno/product-card";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.slug));
  const suggestions = PRODUCTS.filter((p) => !wishlist.includes(p.slug)).slice(0, 4);

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="space-y-2">
        <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Your wishlist
        </h1>
        <p className="text-[15px] text-[#6f6962]">
          Pieces you’ve saved for your space. They stay here on this device.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-[20px] bg-[#f4f2ef] py-16 px-6 text-center space-y-2">
          <p className="text-[15px] text-[#6f6962]">
            Nothing saved yet — tap the heart on any piece to keep it here.
          </p>
          <Link
            href="/collections"
            className="inline-block text-[14px] font-medium text-[#151311] underline underline-offset-4"
          >
            Browse collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {savedProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      <div className="border-t border-black/10 pt-12 space-y-7">
        <h2 className="font-display text-[28px] font-normal text-[#151311]">
          More to consider
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {suggestions.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
