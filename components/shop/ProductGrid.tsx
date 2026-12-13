"use client";

import Link from "next/link";
import { useProducts } from "@/lib/store-data";
import { useSearchParams } from "next/navigation";

import ProductCard from "@/components/shop/ProductCard";

export default function ProductGrid() {
  const PRODUCTS = useProducts();
  const params = useSearchParams();
  const category = params.get("category");
  const brand = params.get("brand");
  const filter = params.get("filter");
  const min = params.get("min");
  const max = params.get("max");
  const rating = params.get("rating");
  const q = params.get("q");

  let list = PRODUCTS;
  if (category) list = list.filter((p) => p.category === category);
  if (brand) list = list.filter((p) => p.brand === brand);
  if (filter === "new") list = list.filter((p) => p.tags.includes("new"));
  if (filter === "flash") list = list.filter((p) => p.flash);
  if (min) list = list.filter((p) => p.price >= Number(min));
  if (max) list = list.filter((p) => p.price <= Number(max));
  if (rating) list = list.filter((p) => p.rating >= Number(rating));
  if (q) {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    list = list.filter((p) => {
      const haystack =
        `${p.name} ${p.brand} ${p.category} ${p.features.join(" ")}`.toLowerCase();
      return tokens.every((tk) => haystack.includes(tk));
    });
  }

  const activeLabel =
    (q ? `Search: "${q}"` : null) ||
    category ||
    brand ||
    (filter === "new"
      ? "New Arrivals"
      : filter === "flash"
        ? "Flash Deals"
        : min || max
          ? `Price ৳${min ?? "0"} – ৳${max ?? "∞"}`
          : rating
            ? `${rating}★ & above`
            : null);

  return (
    <section className="lg:col-span-3">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-sm text-neutral-muted">
          Showing{" "}
          <span className="font-bold text-neutral-dark">
            {list.length > 0 ? `1–${list.length}` : "0"}
          </span>{" "}
          of{" "}
          <span className="font-bold text-neutral-dark">
            {list.length} Products
          </span>
        </p>
        <div className="flex items-center gap-2">
          <label className="text-xs text-neutral-muted font-medium">
            Sort by:
          </label>
          <select className="text-xs font-semibold border border-neutral-border rounded-lg px-2.5 py-2 bg-white">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Top Rated</option>
          </select>
        </div>
      </div>

      {activeLabel && (
        <div className="flex items-center gap-2 mb-5">
          <span className="text-xs font-semibold text-neutral-muted">
            Filter:
          </span>
          <span className="inline-flex items-center gap-2 bg-brand-light text-brand text-xs font-bold px-3 py-1.5 rounded-full">
            {activeLabel}
            <Link href="/shop" className="hover:text-brand-hover">
              ✕
            </Link>
          </span>
        </div>
      )}

      {list.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-border p-12 text-center">
          <div className="text-5xl mb-3">🔍</div>
          <h3 className="font-bold text-neutral-dark">No products found</h3>
          <p className="text-sm text-neutral-muted mt-1">
            Try a different category or browse everything.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-4 bg-brand hover:bg-brand-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg"
          >
            View All Products
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      {!activeLabel && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand text-white text-sm font-bold">
            1
          </span>
          <span className="w-9 h-9 flex items-center justify-center rounded-lg border border-neutral-border bg-white text-sm font-semibold text-neutral-dark">
            2
          </span>
          <span className="w-9 h-9 flex items-center justify-center rounded-lg border border-neutral-border bg-white text-sm font-semibold text-neutral-dark">
            3
          </span>
          <span className="px-3 h-9 flex items-center justify-center rounded-lg border border-neutral-border bg-white text-sm font-semibold text-neutral-dark">
            Next →
          </span>
        </div>
      )}
    </section>
  );
}
