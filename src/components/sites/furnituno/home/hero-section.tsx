import Link from "next/link";
import { HERO_ASSETS, PRODUCTS } from "@/lib/furnituno-data";
import { ArrowUpRightIcon } from "../icons";

export function HeroSection() {
  const sofa = PRODUCTS.find((p) => p.slug === "the-57-sofa") ?? PRODUCTS[0];
  const chair = PRODUCTS.find((p) => p.slug === "eden-rock") ?? PRODUCTS[1];

  return (
    <section className="bp-hero-shell pt-1">
      <div className="relative overflow-hidden rounded-[24px] bg-[#f4f2ef] px-6 pt-12 pb-10 md:px-16 md:pt-16 md:pb-16 lg:min-h-[756px] lg:flex lg:items-center">
        {/* Left Content Column */}
        <div className="relative z-10 max-w-[560px] space-y-6">
          <p className="text-[14px] font-normal tracking-[0.01em] text-[#6f6962]">
            Modern Family House
          </p>

          <h1 className="font-display text-[44px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Bespoke Design Studio
          </h1>

          <p className="text-[16px] leading-[1.6] text-[#6f6962] max-w-[440px]">
            Blending bespoke Indian artistry with world-class designs — tailored furniture for homes, hotels, and commercial spaces.
          </p>

          <div className="pt-1">
            <Link
              href="/collections"
              className="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-[#151311] px-6 text-[14px] font-normal text-white transition-opacity hover:opacity-85"
            >
              <span>Discover More</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Floating Hero Product Cards */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[490px]">
            <Link
              href={`/products/${chair.slug}`}
              className="flex items-center gap-3.5 rounded-[16px] bg-white p-3 shadow-[0_4px_20px_rgba(21,19,17,0.04)] transition-transform hover:-translate-y-0.5"
            >
              <div className="w-[62px] h-[62px] rounded-[12px] bg-[#f4f2ef] shrink-0 overflow-hidden">
                <img
                  src={chair.studioImage}
                  alt={chair.name}
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-normal leading-snug text-[#151311] truncate">
                  {chair.name}
                </p>
                <p className="text-[13px] text-[#6f6962] pt-0.5">
                  {chair.category} · <span className="text-[#151311] font-medium">Bespoke</span>
                </p>
              </div>
            </Link>

            <Link
              href={`/products/${sofa.slug}`}
              className="flex items-center gap-3.5 rounded-[16px] bg-white p-3 shadow-[0_4px_20px_rgba(21,19,17,0.04)] transition-transform hover:-translate-y-0.5"
            >
              <div className="w-[62px] h-[62px] rounded-[12px] bg-[#f4f2ef] shrink-0 overflow-hidden">
                <img
                  src={sofa.studioImage}
                  alt={sofa.name}
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-normal leading-snug text-[#151311] truncate">
                  {sofa.name}
                </p>
                <p className="text-[13px] text-[#6f6962] pt-0.5">
                  {sofa.category} · <span className="text-[#151311] font-medium">Custom</span>
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Right Layered Visuals (Pendants + Lounge Chair) */}
        <div className="relative mt-10 lg:mt-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] flex flex-col items-center justify-end pointer-events-none select-none">
          <img
            src={HERO_ASSETS.pendants}
            alt="Suspended dome pendant lamps"
            className="w-[170px] sm:w-[210px] lg:w-[235px] lg:absolute lg:top-0 lg:left-[30%] object-contain"
          />
          <img
            src={HERO_ASSETS.chair}
            alt="Sculpted upholstered lounge chair"
            className="w-[320px] sm:w-[420px] lg:w-[495px] lg:mr-8 lg:mb-2 object-contain"
          />
        </div>
      </div>
    </section>
  );
}
