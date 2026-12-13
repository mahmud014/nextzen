"use client";

import { CATEGORY_EMOJI } from "@/lib/products";
import { useProducts } from "@/lib/store-data";

export default function CategoriesGrid() {
  const PRODUCTS = useProducts();
  const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));
  return (
    <section data-purpose="shop-by-category">
    <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
    <span className="w-2.5 h-6 bg-brand rounded-full"></span>
    <h2 className="text-lg font-bold text-ink-primary">Shop by Category</h2>
    </div>
    <a className="text-xs font-bold text-brand hover:underline flex items-center gap-1" href="/shop">
              View All Categories
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </a>
    </div>
    <div className="grid grid-cols-3 lg:grid-cols-6 gap-4">
    {CATEGORIES.map((c) => (
      <a key={c} className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href={`/shop?category=${encodeURIComponent(c)}`}>
      <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand flex items-center justify-center transition-colors mb-2.5 text-2xl">
      {CATEGORY_EMOJI[c]}
      </div>
      <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">{c}</span>
      <span className="text-[10px] text-gray-400">{PRODUCTS.filter((p) => p.category === c).length} Items</span>
      </a>
    ))}
    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="/shop">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand flex items-center justify-center transition-colors mb-2.5 text-2xl">
    🛍️
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">All Products</span>
    <span className="text-[10px] text-gray-400">{PRODUCTS.length} Items</span>
    </a>
    </div>
    </section>
  );
}
