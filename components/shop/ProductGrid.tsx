"use client";

import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/shop/ProductCard";

export default function ProductGrid() {
  return (
    <section className="lg:col-span-3">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-sm text-neutral-muted">
          Showing{" "}
          <span className="font-bold text-neutral-dark">
            1–{PRODUCTS.length}
          </span>{" "}
          of{" "}
          <span className="font-bold text-neutral-dark">
            {PRODUCTS.length} Products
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
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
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
    </section>
  );
}
