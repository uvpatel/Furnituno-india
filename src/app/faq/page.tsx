import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, FAQS } from "@/lib/furnituno-data";
import { FaqAccordion } from "@/components/sites/furnituno/home/faq-accordion";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";

export const metadata: Metadata = {
  title: "Frequent Questions — Help & FAQ | Furnituno India",
  description:
    "Answers on bespoke furniture customization, pricing flexibility, design revisions, international sourcing, and delivery across India.",
};

export default function FaqPage() {
  const groups = Array.from(new Set(FAQS.map((f) => f.group)));

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Help center</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Frequent questions
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[400px]">
          Furnituno: Bringing the world&apos;s finest designs to your doorstep.
        </p>
      </div>

      <div className="space-y-14">
        {groups.map((grp) => (
          <div key={grp} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <h2 className="lg:col-span-4 font-display text-[26px] font-normal text-[#151311]">
              {grp}
            </h2>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQS.filter((f) => f.group === grp)} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[24px] bg-[#2e2824] text-white px-8 py-10 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="font-display text-[30px] font-normal">
            {BRAND.closingHeading}
          </h2>
          <p className="text-[14px] text-white/75">
            {BRAND.phone} · {BRAND.email} · {BRAND.address}
          </p>
        </div>
        <Link
          href="/contacts"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-medium text-[#151311] hover:bg-[#f4f2ef] transition-colors shrink-0 self-start md:self-auto"
        >
          <span>Contact Us</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
