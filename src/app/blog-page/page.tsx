import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_ARTICLES } from "@/lib/furnituno-data";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";

export const metadata: Metadata = {
  title: "Blog Page — Design Stories & Guides | Furnituno India",
  description:
    "Editorial stories, living room furniture trends, sofa sizing advice, and interior inspiration from Furnituno.",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_ARTICLES;

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Journal</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Blog Page
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[380px]">
          Notes on interiors, bespoke craftsmanship, upholstery choices, and timeless design from Furnituno.
        </p>
      </div>

      {/* Featured Article */}
      <Link
        href={`/blog-page/${featured.slug}`}
        className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-black/10 pb-14"
      >
        <div className="lg:col-span-6 overflow-hidden rounded-[20px] bg-[#f4f2ef] aspect-[4/3]">
          <img
            src={featured.image}
            alt={featured.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <p className="text-[13px] text-[#6f6962]">
            {featured.category} · {featured.date}
          </p>
          <h2 className="font-display text-[30px] md:text-[38px] font-normal leading-[1.15] text-[#151311] group-hover:opacity-80 transition-opacity">
            {featured.title}
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#6f6962]">
            {featured.excerpt}
          </p>
          <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#151311] pt-2">
            <span>Read the article</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>

      {/* More Articles Grid */}
      <div className="space-y-8">
        <h2 className="font-display text-[26px] font-normal text-[#151311]">
          More from our blog
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {rest.map((art) => (
            <Link key={art.slug} href={`/blog-page/${art.slug}`} className="group block">
              <div className="overflow-hidden rounded-[16px] bg-[#f4f2ef] aspect-[4/3]">
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-[13px] text-[#6f6962]">
                {art.date} — {art.category}
              </p>
              <h3 className="mt-1.5 font-display text-[21px] font-normal leading-[1.25] text-[#151311] group-hover:opacity-75 transition-opacity">
                {art.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#6f6962]">{art.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
