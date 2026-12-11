import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/sites/furnituno/catalog-browser";

export const metadata: Metadata = {
  title: "Collections — Our Product Range | Furnituno India",
  description:
    "Explore our thoughtfully curated collection of bespoke furniture and home décor.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const hasFilter = Boolean(sp.category || sp.q);

  return (
    <div className="bp-container py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8 mb-10">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Collections</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Our Product Range
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[380px]">
          Explore our thoughtfully curated collection of bespoke furniture and home décor.
        </p>
      </div>

      <CatalogBrowser
        initialCategory={sp.category ?? "all"}
        initialQuery={sp.q ?? ""}
        showCategoryGrid={!hasFilter}
      />
    </div>
  );
}
