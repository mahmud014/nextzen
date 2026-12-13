import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS, type Product } from "@/lib/products";
import ProductDesign from "@/components/product/ProductDesign";

export const dynamic = "force-dynamic";

async function loadCatalog(): Promise<Product[]> {
  try {
    const { seedCatalog, serializeProduct } = await import("@/lib/server-catalog");
    const { connectDB } = await import("@/lib/db");
    const { ProductDoc } = await import("@/lib/models");
    await seedCatalog();
    await connectDB();
    const rows = await ProductDoc.find({ active: true }).sort({ createdAt: 1 });
    if (rows.length) return rows.map((r) => serializeProduct(r.toObject())) as unknown as Product[];
  } catch {}
  return PRODUCTS;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const catalog = await loadCatalog();
  const product = catalog.find((p) => p.slug === slug) ?? getProduct(slug);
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
  const catalog = await loadCatalog();
  const product = catalog.find((p) => p.slug === slug);
  if (!product) notFound();

  const others = catalog.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ];
  const cable = others.find((p) => p.category === "Accessories");
  const extra = others.find(
    (p) => p.slug !== cable?.slug && p.category !== product.category
  );
  const bundle = [cable, extra].filter(Boolean) as unknown as Product[];

  return <ProductDesign product={product} related={related} bundleCandidates={bundle} />;
}
