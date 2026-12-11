import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";

export const metadata: Metadata = {
  title: "International Sourcing & Delivery | Furnituno India",
  description:
    "How Furnituno manages bespoke Indian manufacturing, international container sourcing, and doorstep delivery across India.",
};

const SECTIONS = [
  {
    id: "sourcing",
    title: "International sourcing",
    body: "We collaborate with top manufacturers from Italy, Turkey, Bali, Vietnam, and China. Whether it’s a part-load or full container load, our team handles every aspect of the import process to ensure seamless delivery.",
  },
  {
    id: "custom-import",
    title: "Factory-direct custom pieces",
    body: "In addition to curated selections, we offer custom-made furniture sourced from global manufacturers and crafted directly in their factories to your unique specifications.",
  },
  {
    id: "indian-craft",
    title: "Bespoke Indian manufacturing",
    body: "Our Indian-made furniture is crafted by skilled artisans blending traditional techniques with contemporary design, customized in dimensions, materials, and finishes.",
  },
  {
    id: "delivery",
    title: "Doorstep delivery across India",
    body: `We coordinate end-to-end logistics and turnkey installation across India. Reach us at ${BRAND.email} or ${BRAND.phone} for project timelines.`,
  },
];

export default function ShippingReturnsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <div className="border-b border-black/10 pb-8 max-w-[700px] space-y-3">
        <p className="text-[13px] text-[#6f6962]">Studio Guide</p>
        <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Sourcing &amp; Delivery
        </h1>
        <p className="text-[15px] leading-[1.6] text-[#6f6962]">
          Seamless coordination from workshop crafting and global sourcing to doorstep delivery across India.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-4 rounded-[18px] bg-[#f4f2ef] p-6 space-y-2.5 lg:sticky lg:top-24">
          <p className="text-[14px] font-medium text-[#151311]">On this page</p>
          <ul className="space-y-2 text-[14px] text-[#6f6962]">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-[#151311]">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="lg:col-span-8 divide-y divide-black/10">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="py-7 first:pt-0 space-y-2.5">
              <h2 className="font-display text-[26px] font-normal text-[#151311]">
                {s.title}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#6f6962]">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
