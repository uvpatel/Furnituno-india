import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_ARTICLES, getArticleBySlug } from "@/lib/furnituno-data";

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const art = getArticleBySlug(slug);
  return {
    title: art ? `${art.title} — Furnituno Blog` : "Article Not Found",
    description: art?.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = BLOG_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) notFound();

  const article = BLOG_ARTICLES[idx];
  const nextArticle = BLOG_ARTICLES[(idx + 1) % BLOG_ARTICLES.length];
  const keepReading = BLOG_ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <article className="bp-container py-12 md:py-16 space-y-16">
      <div className="max-w-[820px] mx-auto space-y-5">
        <Link href="/blog-page" className="text-[13px] text-[#6f6962] hover:text-[#151311]">
          ‹ All articles
        </Link>
        <p className="text-[13px] text-[#6f6962]">
          {article.category} · {article.date} · {article.readTime}
        </p>
        <h1 className="font-display text-[36px] md:text-[48px] font-normal leading-[1.1] tracking-[-0.025em] text-[#151311]">
          {article.title}
        </h1>
        <p className="text-[16px] leading-[1.6] text-[#6f6962]">{article.excerpt}</p>
      </div>

      <div className="max-w-[1000px] mx-auto overflow-hidden rounded-[22px] bg-[#f4f2ef]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-[300px] sm:h-[460px] object-cover"
        />
      </div>

      <div className="max-w-[680px] mx-auto space-y-6">
        {article.paragraphs.map((p, i) => (
          <div key={i} className="space-y-2.5">
            {p.heading && (
              <h2 className="font-display text-[26px] font-normal text-[#151311] pt-2">
                {p.heading}
              </h2>
            )}
            <p className="text-[16px] leading-[1.75] text-[#151311]/85">{p.body}</p>
          </div>
        ))}

        <div className="border-t border-black/10 pt-6 flex justify-end">
          <Link
            href={`/blog-page/${nextArticle.slug}`}
            className="text-[14px] font-medium text-[#151311] hover:opacity-70"
          >
            {nextArticle.title} ›
          </Link>
        </div>
      </div>

      <div className="border-t border-black/10 pt-12 space-y-7">
        <h2 className="font-display text-[28px] font-normal text-[#151311]">
          Keep reading
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {keepReading.map((art) => (
            <Link key={art.slug} href={`/blog-page/${art.slug}`} className="group block">
              <div className="overflow-hidden rounded-[16px] bg-[#f4f2ef] aspect-[4/3]">
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[13px] text-[#6f6962]">
                {art.date} — {art.category}
              </p>
              <h3 className="mt-1 font-display text-[19px] font-normal text-[#151311] group-hover:opacity-75">
                {art.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
