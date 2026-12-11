import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/sites/furnituno/catalog-browser";

export const metadata: Metadata = {
  title: "All Furniture — Furnituno India",
  description:
    "Browse bespoke Indian and internationally sourced furniture across 17 categories.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="bp-container py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Our Product Range</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Furniture for every room
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[420px]">
          Made-to-order Indian craftsmanship and curated international furniture for homes, hotels, and commercial spaces.
        </p>
      </div>

      <CatalogBrowser
        initialCategory={sp.category ?? "all"}
        initialQuery={sp.q ?? ""}
        showCategoryGrid={false}
      />
    </div>
  );
}
