import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getProductBySlug } from "@/lib/furnituno-data";
import { ProductDetailClient } from "@/components/sites/furnituno/product-detail-client";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return {
    title: product ? `${product.name} — Furnituno India` : "Piece Not Found",
    description: product?.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PRODUCTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const product = PRODUCTS[idx];
  const crossCategory = PRODUCTS.filter(
    (p) => p.slug !== slug && p.categorySlug !== product.categorySlug && p.featuredHome
  );
  const sameCategory = PRODUCTS.filter(
    (p) => p.slug !== slug && p.categorySlug === product.categorySlug
  ).slice(0, 1);
  const related = sameCategory.concat(crossCategory).slice(0, 4);

  const prevProduct = idx > 0 ? PRODUCTS[idx - 1] : undefined;
  const nextProduct = idx < PRODUCTS.length - 1 ? PRODUCTS[idx + 1] : undefined;

  return (
    <ProductDetailClient
      product={product}
      related={related}
      prevProduct={prevProduct}
      nextProduct={nextProduct}
    />
  );
}
