import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, PROJECTS } from "@/lib/furnituno-data";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";

export const metadata: Metadata = {
  title: "Our Projects — Portfolio & Completed Works | Furnituno India",
  description:
    "Completed residential, commercial, boutique, and exhibition projects across Ahmedabad and Anand.",
};

export default function OurProjectsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Portfolio</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Our Projects
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[440px]">
          Completed residences, villas, studios, boutiques, and exhibitions crafted with bespoke furniture and turnkey coordination.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {PROJECTS.map((proj) => (
          <div key={proj.slug} className="group flex flex-col">
            <div className="overflow-hidden rounded-[20px] bg-[#f4f2ef] aspect-[4/3]">
              <img
                src={proj.image}
                alt={`${proj.title} — ${proj.location}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-[21px] font-normal text-[#151311]">
                  {proj.title}
                </h2>
                <span className="text-[13px] text-[#6f6962] shrink-0">
                  {proj.location}
                </span>
              </div>
              <p className="text-[14px] text-[#6f6962]">{proj.scope}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Closing CTA */}
      <div className="rounded-[24px] bg-[#2e2824] text-white px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="font-display text-[28px] md:text-[34px] font-normal">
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
          <span>Discuss a project</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
