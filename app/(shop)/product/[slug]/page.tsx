import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  discountPct,
  getProduct,
  PRODUCT_SPECS,
} from "@/lib/products";
import ProductCard from "@/components/shop/ProductCard";
import ProductActions from "@/components/product/ProductActions";
import PriceBlock from "@/components/product/PriceBlock";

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
  if (!product) return { title: "Product Not Found | NextZen" };
  return {
    title: `${product.name} | NextZen`,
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

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  )
    .concat(PRODUCTS.filter((p) => p.category !== product.category))
    .slice(0, 4);

  return (
    <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
      <nav className="flex items-center gap-2 text-xs text-neutral-muted mb-5 flex-wrap">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-brand">
          Shop
        </Link>
        <span>/</span>
        <span className="hover:text-brand">{product.category}</span>
        <span>/</span>
        <span className="text-neutral-dark font-semibold line-clamp-1">
          {product.name}
        </span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 bg-white rounded-2xl border border-neutral-border p-6">
        <div>
          <div
            className={`relative h-96 rounded-2xl bg-gradient-to-br ${product.tile} flex items-center justify-center`}
          >
            <span className="text-[10rem] leading-none">{product.emoji}</span>
            <span className="absolute top-4 left-4 bg-brand text-white text-xs font-bold px-2.5 py-1 rounded-md">
              -{discountPct(product)}% OFF
            </span>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-20 rounded-xl bg-gradient-to-br ${product.tile} flex items-center justify-center text-3xl ${i === 0 ? "ring-2 ring-brand" : "opacity-70"}`}
              >
                {product.emoji}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-brand uppercase tracking-widest">
            {product.brand} · {product.category}
          </p>
          <h1 className="text-2xl font-extrabold text-neutral-dark mt-2 leading-snug">
            {product.name}
          </h1>
          <div className="flex items-center gap-2 mt-3 text-sm">
            <span className="text-amber-400">★★★★★</span>
            <span className="font-bold text-neutral-dark">
              {product.rating}
            </span>
            <span className="text-neutral-muted">
              ({product.reviews} reviews)
            </span>
            <span className="text-emerald-600 font-bold ml-2">● In Stock</span>
          </div>

          <PriceBlock product={product} />

          <ul className="mt-5 space-y-2">
            {product.features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-2 text-sm text-neutral-dark"
              >
                <span className="text-emerald-500 font-bold">✓</span> {f}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <ProductActions slug={product.slug} />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6 text-xs">
            <div className="bg-neutral-surface rounded-xl p-3">
              🚚 <span className="font-bold">Fast Delivery</span>
              <p className="text-neutral-muted mt-0.5">
                24–48 hrs inside Dhaka, 2–4 days nationwide
              </p>
            </div>
            <div className="bg-neutral-surface rounded-xl p-3">
              💵 <span className="font-bold">Cash on Delivery</span>
              <p className="text-neutral-muted mt-0.5">
                Pay at your doorstep — bKash / Nagad also accepted
              </p>
            </div>
            <div className="bg-neutral-surface rounded-xl p-3">
              🛡️ <span className="font-bold">Official Warranty</span>
              <p className="text-neutral-muted mt-0.5">
                100% authentic product with brand warranty
              </p>
            </div>
            <div className="bg-neutral-surface rounded-xl p-3">
              ↩️ <span className="font-bold">7-Day Replacement</span>
              <p className="text-neutral-muted mt-0.5">
                Easy replacement for any manufacturing defect
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-2xl border border-neutral-border p-6 mt-6">
        <h2 className="text-lg font-extrabold text-neutral-dark mb-3">
          Product Description
        </h2>
        <p className="text-sm text-neutral-body leading-relaxed">
          {product.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {product.features.map((f) => (
            <span
              key={f}
              className="bg-brand-light text-brand text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      {PRODUCT_SPECS[product.slug] && (
        <section className="bg-white rounded-2xl border border-neutral-border p-6 mt-6">
          <h2 className="text-lg font-extrabold text-neutral-dark mb-4">
            Specifications
          </h2>
          <div className="overflow-hidden rounded-xl border border-neutral-border">
            <table className="w-full text-sm">
              <tbody>
                {PRODUCT_SPECS[product.slug].map(([label, value], idx) => (
                  <tr key={label} className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                    <td className="py-2.5 px-4 font-semibold text-neutral-dark w-44 align-top border-r border-neutral-border">{label}</td>
                    <td className="py-2.5 px-4 text-neutral-body">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-ink-primary mb-5">
          Related Products
        </h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
