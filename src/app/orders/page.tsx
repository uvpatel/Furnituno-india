"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/furnituno-data";
import { useStore } from "@/components/sites/furnituno/store-provider";
import { ProductCard } from "@/components/sites/furnituno/product-card";

export default function OrdersPage() {
  const { orders } = useStore();
  const suggestions = PRODUCTS.slice(0, 4);

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="space-y-2">
        <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Your inquiries
        </h1>
        <p className="text-[15px] text-[#6f6962]">
          Quote requests submitted on this device. Our studio team will reach out with customization &amp; delivery details.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-[20px] bg-[#f4f2ef] py-16 px-6 text-center space-y-2">
          <p className="text-[15px] text-[#6f6962]">No inquiries yet.</p>
          <Link
            href="/collections"
            className="inline-block text-[14px] font-medium text-[#151311] underline underline-offset-4"
          >
            Browse collections
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-[20px] border border-black/10 bg-white p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-[18px] text-[#151311]">{ord.id}</p>
                <span className="text-[13px] text-[#6f6962]">{ord.createdAt}</span>
              </div>
              <p className="text-[14px] text-[#6f6962]">
                {ord.customerName} · {ord.email} · {ord.city} ({ord.deliveryMethod})
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {ord.items.map((item) => (
                  <span
                    key={`${item.slug}-${item.finish}`}
                    className="rounded-full bg-[#f4f2ef] px-3 py-1 text-[12px] text-[#151311]"
                  >
                    {item.quantity} × {item.name} ({item.finish})
                  </span>
                ))}
              </div>
            </div>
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
