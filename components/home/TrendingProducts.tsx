"use client";

import { useState } from "react";
import { useProducts } from "@/lib/store-data";

import ProductCard from "@/components/shop/ProductCard";

const TABS = ["Trending Deals", "New Releases", "Best Sellers", "Top Rated"];

export default function TrendingProducts() {
  const PRODUCTS = useProducts();
  const [activeTab, setActiveTab] = useState("Trending Deals");

  const filtered =
    activeTab === "New Releases"
      ? PRODUCTS.filter((p) => p.tags.includes("new"))
      : activeTab === "Best Sellers"
        ? PRODUCTS.filter((p) => p.tags.includes("best"))
        : activeTab === "Top Rated"
          ? [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 6)
          : PRODUCTS.filter((p) => p.tags.includes("trending"));

  return (
    <section className="max-w-[1320px] mx-auto w-full px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="text-xl font-extrabold text-ink-primary">
          Trending Now &amp; New Arrivals
        </h2>
        <div className="flex items-center gap-1 bg-white border border-neutral-border rounded-xl p-1">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                activeTab === tab
                  ? "px-4 py-1.5 rounded-lg bg-brand text-white text-sm font-semibold"
                  : "px-4 py-1.5 rounded-lg text-gray-600 hover:text-brand transition-colors text-sm font-medium"
              }
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.slice(0, 6).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
