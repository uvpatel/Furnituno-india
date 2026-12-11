import Link from "next/link";
import {
  BLOG_ARTICLES,
  BRAND,
  CATEGORIES,
  FAQS,
  HERO_ASSETS,
  PRODUCTS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "@/lib/furnituno-data";
import { ArrowUpRightIcon, QuoteIcon, ServiceGlyph, StarIcon } from "@/components/sites/furnituno/icons";
import { ProductCard } from "@/components/sites/furnituno/product-card";
import { Reveal } from "@/components/sites/furnituno/reveal";
import { HeroSection } from "@/components/sites/furnituno/home/hero-section";
import { FreshPicksCarousel } from "@/components/sites/furnituno/home/fresh-picks-carousel";
import { RoomHotspotsSection } from "@/components/sites/furnituno/home/room-hotspots";
import { FaqAccordion } from "@/components/sites/furnituno/home/faq-accordion";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featuredHome).slice(0, 8);
  const freshPicks = PRODUCTS.filter((p) => p.freshPick);
  const homeCategories = CATEGORIES.filter((c) => c.featuredOnHome).slice(0, 6);
  const homeProjects = PROJECTS.filter((p) => p.featuredOnHome).slice(0, 6);
  const homeArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Signature Collection 8-Card Product Grid */}
      <Reveal className="bp-container pt-16 md:pt-24 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5 max-w-[540px]">
            <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
              The Furnituno Signature Collection
            </h2>
            <p className="text-[15px] text-[#6f6962]">
              Discover a carefully curated selection of exquisite furniture that blends masterful Indian craftsmanship with globally inspired designs.
            </p>
          </div>
          <Link
            href="/collections"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#151311] px-6 text-[14px] text-white hover:opacity-85 transition-opacity shrink-0 self-start sm:self-auto"
          >
            <span>Discover More</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Reveal>

      {/* 3. Brand Introduction ("Welcome to Furnituno") + 4 Services Strip */}
      <Reveal className="bp-container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] bg-[#f4f2ef]">
              <img
                src={HERO_ASSETS.aboutRoom}
                alt="Warm tailored living interior by Furnituno"
                className="w-full h-[320px] sm:h-[410px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-[13px] tracking-[0.02em] text-[#6f6962]">who we are</p>
            <h2 className="font-display text-[36px] md:text-[48px] font-normal leading-[1.1] tracking-[-0.025em] text-[#151311]">
              Welcome to Furnituno
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.65] text-[#6f6962]">
              <p>
                We specialize in blending bespoke Indian artistry with world-class designs, offering tailored solutions for homes, hotels, and commercial spaces. Our commitment to quality is matched only by our passion for creating pieces that elevate every space they enter. From exclusive international sourcing to state-of-the-art manufacturing, every Furnituno creation is a statement of refined taste and timeless style.
              </p>
              <p>
                Discover the perfect balance of design and function — Welcome to Furnituno, where your dream interiors take shape.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/about-us"
                className="inline-flex h-11 items-center rounded-full bg-[#151311] px-6 text-[14px] text-white hover:opacity-85 transition-opacity"
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Services Overview Row */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {SERVICES.map((svc) => (
            <div key={svc.id} className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-[12px] bg-[#f4f2ef] flex items-center justify-center text-[#151311] shrink-0">
                <ServiceGlyph type={svc.icon} className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[13px] font-medium tracking-[0.02em] text-[#151311]">
                  {svc.title}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[#6f6962]">
                  {svc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* 4. Dual Promo Cards + 3-Panel Brand Statement Banner */}
      <Reveal className="bp-container space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            href="/sofa"
            className="group relative overflow-hidden rounded-[20px] bg-[#2e2824] min-h-[268px] p-8 md:p-10 flex flex-col justify-between"
          >
            <img
              src={HERO_ASSETS.promoSofas}
              alt="Living — Elegant Comfort"
              className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151311]/85 via-[#151311]/55 to-transparent" />
            <div className="relative z-10 max-w-[320px] space-y-2.5">
              <p className="text-[12px] uppercase tracking-[0.08em] text-white/75">Living</p>
              <h2 className="font-display text-[32px] md:text-[36px] font-normal leading-[1.12] text-white">
                Elegant Comfort
              </h2>
              <p className="text-[14px] text-white/80">
                From sleek straight designs to spacious modular arrangements crafted for luxury.
              </p>
            </div>
            <span className="relative z-10 mt-6 inline-flex h-10 w-fit items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#151311]">
              Discover Living
            </span>
          </Link>

          <Link
            href="/dining"
            className="group relative overflow-hidden rounded-[20px] bg-[#2e2824] min-h-[268px] p-8 md:p-10 flex flex-col justify-between"
          >
            <img
              src={HERO_ASSETS.promoDining}
              alt="Dining — Sophisticated Gatherings"
              className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151311]/85 via-[#151311]/55 to-transparent" />
            <div className="relative z-10 max-w-[340px] space-y-2.5">
              <p className="text-[12px] uppercase tracking-[0.08em] text-white/75">Dining</p>
              <h2 className="font-display text-[32px] md:text-[36px] font-normal leading-[1.12] text-white">
                Sophisticated Gatherings
              </h2>
              <p className="text-[14px] text-white/80">
                Exquisite tables and chairs blending timeless craftsmanship with modern elegance.
              </p>
            </div>
            <span className="relative z-10 mt-6 inline-flex h-10 w-fit items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#151311]">
              Discover Dining
            </span>
          </Link>
        </div>

        {/* 3-Panel Visual Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[20px] bg-[#eeeae5]">
          <div className="lg:col-span-4 h-[260px] lg:h-[380px]">
            <img
              src={HERO_ASSETS.atelierLeft}
              alt="Bespoke living room curation"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center px-8 py-10 space-y-6">
            <h2 className="font-display text-[30px] md:text-[36px] font-normal leading-[1.15] text-[#2e2824]">
              Luxury Meets Craftsmanship
            </h2>
            <div className="w-24 h-px bg-[#2e2824]/15" />
            <div className="grid grid-cols-3 gap-4 w-full max-w-[290px]">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#151311]">
                  <ServiceGlyph type="bespoke" className="w-4 h-4" />
                </div>
                <span className="text-[12px] leading-tight text-[#151311]">
                  Indian craft
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#151311]">
                  <ServiceGlyph type="sourcing" className="w-4 h-4" />
                </div>
                <span className="text-[12px] leading-tight text-[#151311]">
                  Global sourcing
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#151311]">
                  <ServiceGlyph type="turnkey" className="w-4 h-4" />
                </div>
                <span className="text-[12px] leading-tight text-[#151311]">
                  Turnkey support
                </span>
              </div>
            </div>
            <Link
              href="/collections"
              className="inline-flex h-11 items-center rounded-full bg-[#151311] px-6 text-[14px] text-white hover:opacity-85 transition-opacity"
            >
              Explore the collection
            </Link>
          </div>

          <div className="lg:col-span-4 h-[260px] lg:h-[380px]">
            <img
              src={HERO_ASSETS.atelierRight}
              alt="Bedroom furniture — Luxury and Relaxation"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Reveal>

      {/* 5. Our Product Range Carousel */}
      <FreshPicksCarousel items={freshPicks} />

      {/* 6. Featured Project — Interactive Room Scene */}
      <RoomHotspotsSection />

      {/* 7. Shop by Category / Collection Highlight Cards */}
      <Reveal className="bp-container py-16 md:py-24">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[13px] text-[#6f6962] mb-1">Luxury &amp; Relaxation</p>
            <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
              Explore Our Collections
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex h-10 items-center rounded-full bg-[#151311] px-5 text-[14px] text-white hover:opacity-85 transition-opacity shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {homeCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.route}
              className="group overflow-hidden rounded-[20px] bg-[#f4f2ef] p-3 flex flex-col"
            >
              <div className="relative overflow-hidden rounded-[14px] aspect-[4/3]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#151311] shadow-sm transition-transform group-hover:scale-105">
                  <ArrowUpRightIcon className="w-4 h-4" />
                </span>
              </div>
              <div className="flex items-center justify-between px-2 pt-3.5 pb-1">
                <h3 className="font-display text-[18px] font-normal text-[#151311]">
                  {cat.name}
                </h3>
                <span className="text-[13px] text-[#6f6962]">{cat.tagline}</span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* 8. Client Testimonials + Frequent Questions */}
      <Reveal className="bp-container py-12 md:py-20 space-y-20">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-1.5">Testimonials</p>
          <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311] mb-8">
            What Clients Say About Us
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="rounded-[20px] border border-black/10 bg-white p-7 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-[10px] bg-[#f4f2ef] flex items-center justify-center text-[#151311]">
                      <QuoteIcon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1 text-[#151311]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="w-3.5 h-3.5" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[16px] leading-[1.65] text-[#151311]">{t.quote}</p>
                </div>

                <div>
                  <p className="text-[15px] font-medium text-[#151311]">{t.author}</p>
                  <p className="text-[13px] text-[#6f6962]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frequent Questions (S-08) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
              Frequent questions
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[380px]">
              Furnituno: Bringing the world&apos;s finest designs to your doorstep.
            </p>
            <div className="pt-2">
              <Link
                href="/contacts"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#151311] px-6 text-[14px] text-white hover:opacity-85 transition-opacity"
              >
                <span>Contact Us</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </Reveal>

      {/* 9. Recent Works (Projects) */}
      <Reveal className="bp-container py-12 md:py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[13px] text-[#6f6962] mb-1">recent works</p>
            <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
              Our Projects
            </h2>
          </div>
          <Link
            href="/our-projects"
            className="inline-flex h-10 items-center rounded-full bg-[#151311] px-5 text-[14px] text-white hover:opacity-85 transition-opacity shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeProjects.map((proj) => (
            <Link key={proj.slug} href="/our-projects" className="group block">
              <div className="overflow-hidden rounded-[18px] bg-[#f4f2ef] aspect-[4/3]">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-[19px] font-normal text-[#151311]">
                  {proj.title}
                </h3>
                <span className="text-[13px] text-[#6f6962]">{proj.location}</span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* 10. Our Blog Preview */}
      <Reveal className="bp-container py-12 md:py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
            Our Blog
          </h2>
          <Link
            href="/blog-page"
            className="inline-flex h-10 items-center rounded-full bg-[#151311] px-5 text-[14px] text-white hover:opacity-85 transition-opacity shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {homeArticles.map((art) => (
            <Link key={art.slug} href={`/blog-page/${art.slug}`} className="group block">
              <div className="overflow-hidden rounded-[16px] bg-[#f4f2ef] aspect-[4/3]">
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-[13px] text-[#6f6962]">
                {art.category} · {art.date}
              </p>
              <h3 className="mt-1.5 font-display text-[22px] font-normal leading-[1.25] text-[#151311] group-hover:opacity-75 transition-opacity">
                {art.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#6f6962]">{art.excerpt}</p>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* 11. Closing Conversion Banner */}
      <Reveal className="bp-container pt-8 pb-4">
        <div className="rounded-[24px] bg-[#f4f2ef] px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[540px]">
            <h2 className="font-display text-[28px] md:text-[34px] font-normal tracking-[-0.02em] text-[#151311]">
              {BRAND.closingHeading}
            </h2>
            <p className="text-[15px] text-[#6f6962]">
              {BRAND.phone} · {BRAND.email} · {BRAND.address}
            </p>
          </div>
          <Link
            href="/contacts"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#151311] px-7 text-[15px] font-medium text-white hover:opacity-85 transition-opacity shrink-0 self-start md:self-auto"
          >
            <span>Make an Inquiry</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
