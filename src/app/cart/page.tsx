"use client";

import Link from "next/link";
import { BRAND, PRODUCTS } from "@/lib/furnituno-data";
import { useStore } from "@/components/sites/furnituno/store-provider";
import { ProductCard } from "@/components/sites/furnituno/product-card";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";

export default function CartPage() {
  const { bag, updateBagQty, removeFromBag } = useStore();
  const totalCount = bag.reduce((sum, i) => sum + i.quantity, 0);
  const suggestions = PRODUCTS.slice(4, 8);

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
        Your bag
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-4">
          {bag.length === 0 ? (
            <div className="rounded-[20px] bg-[#f4f2ef] py-16 px-6 text-center">
              <p className="text-[15px] text-[#6f6962]">Your bag is empty.</p>
            </div>
          ) : (
            bag.map((item) => (
              <div
                key={`${item.slug}-${item.finish}`}
                className="flex items-center gap-5 rounded-[20px] bg-[#f4f2ef] p-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="w-24 h-24 rounded-xl bg-white overflow-hidden shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain p-2"
                  />
                </Link>
                <div className="flex-1 min-w-0 space-y-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-[18px] text-[#151311] block truncate"
                  >
                    {item.name}
                  </Link>
                  <p className="text-[13px] text-[#6f6962]">
                    {item.category} · {item.finish}
                  </p>
                  <div className="pt-2 flex items-center gap-4">
                    <div className="inline-flex items-center rounded-full bg-white px-3 h-8 gap-3 text-[13px]">
                      <button
                        type="button"
                        onClick={() => updateBagQty(item.slug, item.finish, -1)}
                        className="cursor-pointer"
                      >
                        −
                      </button>
                      <span className="font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateBagQty(item.slug, item.finish, 1)}
                        className="cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromBag(item.slug, item.finish)}
                      className="text-[13px] text-[#6f6962] hover:text-[#151311] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

          <Link
            href="/collections"
            className="inline-block pt-2 text-[14px] font-medium text-[#151311] hover:opacity-75"
          >
            ← Continue exploring collections
          </Link>
        </div>

        <aside className="lg:col-span-4 rounded-[20px] bg-[#f4f2ef] p-6 space-y-5">
          <p className="text-[14px] font-medium text-[#151311]">Selection summary</p>
          <div className="space-y-2.5 text-[14px]">
            <div className="flex justify-between">
              <span className="text-[#6f6962]">Selected pieces</span>
              <span className="text-[#151311] font-medium">{totalCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6f6962]">Customization</span>
              <span className="text-[#151311]">Materials &amp; dimensions</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6f6962]">Studio support</span>
              <span className="text-[#151311]">Pan-India coordination</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="h-12 w-full rounded-full bg-[#151311] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 hover:opacity-85 transition-opacity"
          >
            <span>Proceed to quote request</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>

          <p className="text-[12px] text-[#6f6962] text-center">
            Direct assistance: {BRAND.phone} · {BRAND.email}
          </p>
        </aside>
      </div>

      <div className="border-t border-black/10 pt-12 space-y-7">
        <h2 className="font-display text-[28px] font-normal text-[#151311]">
          Pairs well with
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
