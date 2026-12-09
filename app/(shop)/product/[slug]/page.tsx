import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS } from "@/lib/products";
import ProductDesign from "@/components/product/ProductDesign";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found — NextZen" };
  return {
    title: `${product.name} — NextZen`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = PRODUCTS.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ];
  const cable = others.find((p) => p.category === "Accessories");
  const extra = others.find(
    (p) => p.slug !== cable?.slug && p.category !== product.category
  );
  const bundleCandidates = [cable, extra].filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <ProductDesign
      product={product}
      related={related}
      bundleCandidates={bundleCandidates}
    />
  );
}
